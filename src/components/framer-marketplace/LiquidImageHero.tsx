"use client";

import { useRef, useEffect, useState, useCallback } from "react";

interface ImageProp {
  src: string;
  alt?: string;
}

interface Hotspot {
  x: number;
  y: number;
}

interface LiquidImageProps {
  image?: ImageProp;
  strength?: number;   // 0.01 – 0.5  (default 0.15)
  speed?: number;      // 0.01 – 1    (default 0.18)
  borderRadius?: number;
  hotspots?: Hotspot[];
  style?: React.CSSProperties;
  className?: string;
}

// ─── GLSL shaders ────────────────────────────────────────────────────────────

const VERTEX_SHADER = /* glsl */ `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0, 1);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  varying vec2 v_uv;

  uniform sampler2D u_image;
  uniform vec2 u_mouse;
  uniform float u_time;
  uniform float u_strength;
  uniform float u_speed;
  uniform vec2 u_resolution;

  #define MAX_WAKE 16
  uniform int u_wakeCount;
  uniform vec3 u_wake[MAX_WAKE];   // x, y, t (seconds since start)
  uniform float u_maskRadius;       // [0, 1] relative to min(width, height)

  void main() {
    vec2 uv = v_uv;

    // ── Wake ripples (trail left by mouse movement) ──
    for (int i = 0; i < MAX_WAKE; ++i) {
      if (i >= u_wakeCount) break;
      vec2 w = u_wake[i].xy;
      float t    = u_time - u_wake[i].z;
      float dist = distance(uv, w);
      float amp    = exp(-dist * 16.0) * exp(-t * 1.2);
      float ripple = sin(32.0 * dist - t * 8.0 * u_speed) * 0.04;
      uv += normalize(uv - w) * ripple * u_strength * amp * 2.0;
    }

    // ── Live mouse ripple ──
    if (u_mouse.x >= 0.0 && u_mouse.x <= 1.0 &&
        u_mouse.y >= 0.0 && u_mouse.y <= 1.0) {
      float dist   = distance(uv, u_mouse);
      float ripple = sin(32.0 * dist - u_time * 8.0 * u_speed) * 0.04;
      float effect = exp(-dist * 12.0);
      uv += normalize(uv - u_mouse) * ripple * u_strength * effect * 2.0;
    }

    uv = clamp(uv, 0.0, 1.0);
    vec4 color = texture2D(u_image, uv);

    // ── Grayscale base ──
    float gray = dot(color.rgb, vec3(0.299, 0.587, 0.114));
    vec3 grayColor = vec3(gray);

    // ── Color-reveal mask (mouse + hotspots) ──
    float mask = 0.0;

    if (u_mouse.x >= 0.0 && u_mouse.x <= 1.0 &&
        u_mouse.y >= 0.0 && u_mouse.y <= 1.0 &&
        u_maskRadius > 0.0) {
      float d = distance(uv, u_mouse);
      mask = max(mask, smoothstep(u_maskRadius, u_maskRadius * 0.8, d));
    }

    for (int i = 0; i < MAX_WAKE; ++i) {
      if (i >= u_wakeCount) break;
      float d = distance(uv, u_wake[i].xy);
      mask = max(mask, smoothstep(u_maskRadius, u_maskRadius * 0.8, d));
    }

    vec3 finalColor = mix(grayColor, color.rgb, mask);
    gl_FragColor = vec4(finalColor, color.a);
  }
`;

// ─── Helpers ─────────────────────────────────────────────────────────────────

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  return shader;
}

function createProgram(gl: WebGLRenderingContext, vs: string, fs: string) {
  const program = gl.createProgram()!;
  gl.attachShader(program, compileShader(gl, gl.VERTEX_SHADER, vs));
  gl.attachShader(program, compileShader(gl, gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(program);
  return program;
}

// ─── Component ───────────────────────────────────────────────────────────────

const DEFAULT_IMAGE: ImageProp = {
  src: "https://framerusercontent.com/images/GfGkADagM4KEibNcIiRUWlfrR0.jpg",
  alt: "Liquid Image",
};

export default function LiquidImage({
  image = DEFAULT_IMAGE,
  strength = 0.15,
  speed = 0.18,
  borderRadius = 8,
  hotspots = [],
  style,
  className,
}: LiquidImageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 400, height: 300 });
  const dprRef = useRef(1);

  // Live interaction refs (no re-renders on mouse move)
  const mouseRef = useRef({ x: -10, y: -10, active: false });
  const maskRadiusRef = useRef(0);
  const wakeRef = useRef<{ x: number; y: number; t: number }[]>([]);
  const hotspotsRef = useRef(hotspots);
  const hoveredRef = useRef(false);

  useEffect(() => { hotspotsRef.current = hotspots; }, [hotspots]);

  // ── Resize observer ──
  useEffect(() => {
    if (!canvasRef.current) return;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      dprRef.current = dpr;
      const w = Math.round(canvasRef.current!.offsetWidth * dpr);
      const h = Math.round(canvasRef.current!.offsetHeight * dpr);
      setSize({ width: w, height: h });
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // ── Mouse / touch handlers ──
  const handleMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    let x: number, y: number;

    if ("touches" in e && e.touches.length > 0) {
      x = (e.touches[0].clientX - rect.left) / rect.width;
      y = (e.touches[0].clientY - rect.top) / rect.height;
    } else {
      const me = e as React.MouseEvent;
      x = (me.clientX - rect.left) / rect.width;
      y = (me.clientY - rect.top) / rect.height;
    }

    x = Math.max(0, Math.min(1, x));
    y = Math.max(0, Math.min(1, y));
    mouseRef.current = { x, y, active: true };
    hoveredRef.current = true;

    const now = Date.now();
    wakeRef.current = [
      ...wakeRef.current.filter((w) => now - w.t < 1200),
      { x, y, t: now },
    ].slice(-8);
  }, []);

  const handleLeave = useCallback(() => {
    mouseRef.current = { ...mouseRef.current, active: false };
    hoveredRef.current = false;
  }, []);

  // ── Mask radius animation (hover in / out) ──
  useEffect(() => {
    let animId: number;
    let lastHovered = false;
    let start: number | null = null;
    let from = 0, to = 0;
    const duration = 650;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    function animate(ts: number) {
      const hovered = hoveredRef.current;
      if (hovered !== lastHovered) {
        lastHovered = hovered;
        start = ts;
        from = maskRadiusRef.current;
        to = hovered ? 1.5 : 0;
      }
      if (start === null) start = ts;
      const elapsed = Math.min((ts - start) / duration, 1);
      maskRadiusRef.current = from + (to - from) * easeInOutCubic(elapsed);
      animId = requestAnimationFrame(animate);
    }

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  // ── WebGL render loop ──
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const dpr = dprRef.current || 1;
    canvas.width = size.width;
    canvas.height = size.height;
    canvas.style.width = size.width / dpr + "px";
    canvas.style.height = size.height / dpr + "px";

    let gl = canvas.getContext("webgl") as WebGLRenderingContext | null;
    if (!gl) return;

    let animationId: number;
    let loaded = false;
    const startTime = Date.now();
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = image.src;

    let tex: WebGLTexture | null = null;
    let program: WebGLProgram;
    let uTime: WebGLUniformLocation | null,
      uMouse: WebGLUniformLocation | null,
      uStrength: WebGLUniformLocation | null,
      uSpeed: WebGLUniformLocation | null,
      uResolution: WebGLUniformLocation | null,
      uWake: WebGLUniformLocation | null,
      uWakeCount: WebGLUniformLocation | null,
      uMaskRadius: WebGLUniformLocation | null;

    function setup() {
      if (!gl) return;
      program = createProgram(gl, VERTEX_SHADER, FRAGMENT_SHADER);
      gl.useProgram(program);

      // Full-screen quad
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW
      );
      const loc = gl.getAttribLocation(program, "a_position");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      // Uniform locations
      uTime       = gl.getUniformLocation(program, "u_time");
      uMouse      = gl.getUniformLocation(program, "u_mouse");
      uStrength   = gl.getUniformLocation(program, "u_strength");
      uSpeed      = gl.getUniformLocation(program, "u_speed");
      uResolution = gl.getUniformLocation(program, "u_resolution");
      uWake       = gl.getUniformLocation(program, "u_wake");
      uWakeCount  = gl.getUniformLocation(program, "u_wakeCount");
      uMaskRadius = gl.getUniformLocation(program, "u_maskRadius");

      // Texture
      tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.activeTexture(gl.TEXTURE0);
      gl.uniform1i(gl.getUniformLocation(program, "u_image"), 0);

      loaded = true;
    }

    // Persistent offscreen canvas — created once, reused
    const offCanvas = document.createElement("canvas");
    // Reusable Float32Array for wake data — no allocation per frame
    const wakeDataBuf = new Float32Array(16 * 3);

    function uploadTexture(w: number, h: number) {
      if (!tex || !gl) return;
      offCanvas.width = w;
      offCanvas.height = h;
      const ctx = offCanvas.getContext("2d")!;
      const scale = Math.max(w / img.width, h / img.height);
      const sw = img.width * scale;
      const sh = img.height * scale;
      const sx = (w - sw) / 2;
      const sy = (h - sh) / 2;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, sx, sy, sw, sh);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, offCanvas);
    }

    function render() {
      if (!loaded || !gl) return;
      // ✅ No texture upload here — texture is only re-uploaded on resize/load

      gl.viewport(0, 0, size.width, size.height);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const now = (Date.now() - startTime) / 1000;
      gl.uniform1f(uTime, now);

      // Mouse (invert Y for WebGL coordinate system)
      const mx = mouseRef.current.active ? Math.max(0, Math.min(1, mouseRef.current.x)) : -10;
      const my = mouseRef.current.active ? 1 - Math.max(0, Math.min(1, mouseRef.current.y)) : -10;
      gl.uniform2f(uMouse, mx, my);

      gl.uniform1f(uStrength, strength * 2.5);
      gl.uniform1f(uSpeed, speed);
      gl.uniform2f(uResolution, size.width, size.height);

      // Wake points + persistent hotspots
      const nowMs = Date.now();
      const wakeArr = wakeRef.current.slice(-8);
      const hotspotArr = (hotspotsRef.current || [])
        .slice(0, 8)
        .map((h) => ({ x: h.x, y: h.y, t: nowMs - 100_000 }));
      const allWake = [...wakeArr, ...hotspotArr].slice(-16);

      // Reuse pre-allocated buffer — no garbage collection pressure
      let count = 0;
      for (let i = 0; i < allWake.length; i++) {
        wakeDataBuf[i * 3 + 0] = allWake[i].x;
        wakeDataBuf[i * 3 + 1] = 1 - allWake[i].y; // invert Y
        wakeDataBuf[i * 3 + 2] = (allWake[i].t - startTime) / 1000;
        count++;
      }
      gl.uniform1i(uWakeCount, count);
      gl.uniform3fv(uWake, wakeDataBuf);
      gl.uniform1f(uMaskRadius, maskRadiusRef.current);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animationId = requestAnimationFrame(render);
    }

    img.onload = () => { setup(); uploadTexture(size.width, size.height); render(); };

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      gl = null;
    };
  }, [image.src, size.width, size.height, strength, speed]);

  return (
    <div
      style={{
        ...style,
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        borderRadius,
      }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onTouchMove={handleMove}
      onTouchEnd={handleLeave}
      className={className}
    >
      <canvas
        ref={canvasRef}
        width={size.width}
        height={size.height}
        style={{ width: "100%", height: "100%", display: "block", borderRadius }}
        aria-label={image.alt}
      />
    </div>
  );
}