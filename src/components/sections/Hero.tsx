"use client";

import { useEffect, useRef, useState } from "react";
import { Renderer, Camera, Transform, Texture, Program, Mesh } from "ogl";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

import type { CameraAnimation, ParticleMesh } from "@/lib/hero-carousel/types";
import {
  images,
  perspectives,
  cylinderConfig,
  particleConfig,
  imageConfig,
} from "@/lib/hero-carousel/data";
import {
  drawImageCover,
  getPositionClasses,
  createCylinderGeometry,
  createParticleGeometry,
} from "@/lib/hero-carousel/utils";
import {
  cylinderVertex,
  cylinderFragment,
  particleVertex,
  particleFragment,
} from "@/lib/hero-carousel/shaders";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  CustomEase.create("cinematicSilk", "0.45, 0.05, 0.55, 0.95");
  CustomEase.create("cinematicSmooth", "0.25, 0.1, 0.25, 1");
  CustomEase.create("cinematicFlow", "0.33, 0, 0.2, 1");
  CustomEase.create("cinematicLinear", "0.4, 0, 0.6, 1");
}

export default function Hero() {
  const [isLoading, setIsLoading] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rendererRef = useRef<Renderer | null>(null);
  const cameraRef = useRef<Camera | null>(null);
  const cylinderRef = useRef<Mesh | null>(null);
  const cameraAnimRef = useRef<CameraAnimation>({ x: 0, y: 0, z: 8, rotY: 0 });
  const particlesRef = useRef<ParticleMesh[]>([]);
  const lastRotationRef = useRef(0);
  const velocityRef = useRef(0);
  const momentumRef = useRef(0);
  // Wheel-driven velocity — decays after scroll stops, keeping particles alive
  const wheelVelRef = useRef(0);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    // Track Hero-owned triggers/timelines so cleanup never kills other sections'
    const heroTriggers: ScrollTrigger[] = [];
    let mainTl: gsap.core.Timeline | null = null;

    // ── Renderer ─────────────────────────────────────────────────────────────
    const renderer = new Renderer({
      canvas: canvasRef.current,
      width: window.innerWidth,
      height: window.innerHeight,
      dpr: Math.min(window.devicePixelRatio, 2),
      alpha: true,
      antialias: true,
    });
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 1);
    gl.disable(gl.CULL_FACE);
    rendererRef.current = renderer;

    // ── Responsive dimensions — exact copy from original ──────────────────────
    const getResponsiveDimensions = () => {
      const width = window.innerWidth;
      const isMobile = width < 768;
      const isTablet = width >= 768 && width < 1024;

      const maxRadius = isMobile ? 1.8 : isTablet ? 2.2 : 2.5;
      const cylinderHeight = isMobile ? 0.8 : isTablet ? 1.0 : 1.2;
      const cameraZ = isMobile ? 6 : isTablet ? 7 : 8;
      const fov = isMobile ? 50 : 45;

      return {
        cylinderScale: maxRadius / cylinderConfig.radius,
        cylinderHeight,
        cameraZ,
        fov,
        isMobile,
      };
    };

    const dimensions = getResponsiveDimensions();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const cameraOptions: any = { fov: dimensions.fov };
    if (dimensions.isMobile) {
      cameraOptions.aspect = window.innerWidth / window.innerHeight;
    }
    const camera = new Camera(gl, cameraOptions);
    camera.position.set(0, 0, dimensions.cameraZ);
    cameraRef.current = camera;

    const scene = new Transform();

    // ── Geometry — exact copy ─────────────────────────────────────────────────
    const geometry = createCylinderGeometry(gl, cylinderConfig);

    const hardwareLimit = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
    const isMobileDevice = window.innerWidth < 768;
    const safeLimit = isMobileDevice ? 2048 : Math.min(hardwareLimit, 8192);

    const atlas = document.createElement("canvas");
    const ctx = atlas.getContext("2d", {
      willReadFrequently: false,
      alpha: false,
    })!;
    const numImages = images.length;

    const totalWidthOriginal = imageConfig.width * numImages;
    const scale = Math.min(1, safeLimit / totalWidthOriginal);

    atlas.width = Math.floor(totalWidthOriginal * scale);
    atlas.height = Math.floor(imageConfig.height * scale);

    let loadedImages = 0;
    const imageElements: HTMLImageElement[] = [];

    const circumference = 2 * Math.PI * cylinderConfig.radius;
    const textureAspectRatio =
      imageConfig.height / (imageConfig.width * images.length);
    const idealHeight = circumference * textureAspectRatio;
    const heightCorrection = idealHeight / cylinderConfig.height;

    let lastWidth = window.innerWidth;

    // ── Wheel listener — drives particle opacity with real scroll momentum ────
    const onWheel = (e: WheelEvent) => {
      wheelVelRef.current = Math.min(Math.abs(e.deltaY) * 0.004, 1);
    };
    window.addEventListener("wheel", onWheel, { passive: true });

    // ── Resize handler — exact copy ───────────────────────────────────────────
    const handleResize = () => {
      if (!rendererRef.current || !cameraRef.current || !cylinderRef.current)
        return;
      const currentWidth = window.innerWidth;
      const newDimensions = getResponsiveDimensions();

      if (newDimensions.isMobile && currentWidth === lastWidth) return;
      lastWidth = currentWidth;

      rendererRef.current.setSize(currentWidth, window.innerHeight);
      cameraRef.current.perspective({
        fov: newDimensions.fov,
        aspect: currentWidth / window.innerHeight,
      });

      if (newDimensions.isMobile) {
        cylinderRef.current.scale.set(
          newDimensions.cylinderScale,
          newDimensions.cylinderScale * heightCorrection,
          newDimensions.cylinderScale
        );
      } else {
        cylinderRef.current.scale.set(
          newDimensions.cylinderScale,
          newDimensions.cylinderScale,
          newDimensions.cylinderScale
        );
      }

      if ([8, 7, 6].includes(cameraAnimRef.current.z)) {
        cameraAnimRef.current.z = newDimensions.cameraZ;
      }
    };

    // ── Image loading → atlas → build scene ───────────────────────────────────
    images.forEach((imageSrc, index) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        imageElements[index] = img;
        loadedImages++;

        if (loadedImages === numImages) {
          // Draw strip
          imageElements.forEach((el, i) => {
            const xStartExact = (i / numImages) * atlas.width;
            const xEndExact = ((i + 1) / numImages) * atlas.width;
            const xPos = Math.floor(xStartExact);
            const drawWidthActual = Math.floor(xEndExact) - xPos;
            drawImageCover(ctx, el, xPos, 0, drawWidthActual, atlas.height);
          });

          const texture = new Texture(gl, {
            wrapS: gl.CLAMP_TO_EDGE,
            wrapT: gl.CLAMP_TO_EDGE,
            minFilter: gl.LINEAR,
            magFilter: gl.LINEAR,
            generateMipmaps: false,
          });
          texture.image = atlas;
          texture.needsUpdate = true;

          const program = new Program(gl, {
            vertex: cylinderVertex,
            fragment: cylinderFragment,
            uniforms: {
              tMap: { value: texture },
              uDarkness: { value: 0.3 },
            },
            cullFace: null,
          });

          const cylinder = new Mesh(gl, { geometry, program });
          cylinder.setParent(scene);
          cylinder.rotation.y = 0.5;
          cylinder.scale.set(
            dimensions.cylinderScale,
            dimensions.cylinderScale,
            dimensions.cylinderScale
          );
          cylinderRef.current = cylinder;

          setIsLoading(false);

          // ── Camera + rotation timeline — scrub:2 for smoothness without ScrollSmoother
          mainTl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 2,
            },
          });
          if (mainTl.scrollTrigger) heroTriggers.push(mainTl.scrollTrigger);
          const tl = mainTl;

          tl.to(cameraAnimRef.current, {
            x: 0, y: 0, z: dimensions.cameraZ,
            duration: 1, ease: "cinematicSilk",
          })
            .to(cameraAnimRef.current, {
              x: 0, y: 5, z: 5,
              duration: 1, ease: "cinematicFlow",
            })
            .to(cameraAnimRef.current, {
              x: 1.5, y: 2, z: 2,
              duration: 2, ease: "cinematicLinear",
            })
            .to(cameraAnimRef.current, {
              x: 0.5, y: 0, z: 0.8,
              duration: 3.5, ease: "power1.inOut",
            })
            .to(cameraAnimRef.current, {
              x: -6, y: -1, z: dimensions.cameraZ,
              duration: 1, ease: "cinematicSmooth",
            });

          tl.to(cylinder.rotation, {
            y: "+=28.27",
            duration: 8.5,
            ease: "none",
          }, 0);

          // ── Text timelines — exact copy ──────────────────────────────────
          textRefs.current.forEach((textEl, i) => {
            if (!textEl) return;
            const sectionDuration = 100 / perspectives.length;
            const start = i * sectionDuration;
            const end = (i + 1) * sectionDuration;

            const textTl = gsap.timeline({
              scrollTrigger: {
                trigger: containerRef.current,
                start: `${start}% top`,
                end: `${end}% top`,
                scrub: 0.8,
              },
            });
            if (textTl.scrollTrigger) heroTriggers.push(textTl.scrollTrigger);

            textTl
              .fromTo(textEl, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "cinematicSmooth" })
              .to(textEl, { opacity: 1, duration: 0.6, ease: "none" })
              .to(textEl, { opacity: 0, duration: 0.2, ease: "cinematicSmooth" });
          });

          // ── Particles — exact copy ────────────────────────────────────────
          for (let i = 0; i < particleConfig.numParticles; i++) {
            const { geometry: lineGeometry, userData } = createParticleGeometry(
              gl, particleConfig, i, cylinderConfig.height
            );
            const lineProgram = new Program(gl, {
              vertex: particleVertex,
              fragment: particleFragment,
              uniforms: {
                uColor: { value: [1.0, 1.0, 1.0] },
                uOpacity: { value: 0.0 },
              },
              transparent: true,
              depthTest: true,
            });
            const particle = new Mesh(gl, {
              geometry: lineGeometry,
              program: lineProgram,
              mode: gl.LINE_STRIP,
            }) as ParticleMesh;
            particle.userData = userData;
            particle.setParent(scene);
            particlesRef.current.push(particle);
          }

          window.addEventListener("resize", handleResize);

          // ── RAF loop ──────────────────────────────────────────────────────
          const animate = () => {
            requestAnimationFrame(animate);

            camera.position.set(
              cameraAnimRef.current.x,
              cameraAnimRef.current.y,
              cameraAnimRef.current.z
            );
            camera.lookAt([0, 0, 0]);

            if (cylinderRef.current) {
              const currentRotation = cylinderRef.current.rotation.y;
              velocityRef.current = currentRotation - lastRotationRef.current;
              lastRotationRef.current = currentRotation;

              const inertiaFactor = 0.15;
              const decayFactor = 0.92;
              momentumRef.current =
                momentumRef.current * decayFactor +
                velocityRef.current * inertiaFactor;

              // Decay wheel velocity → particles fade smoothly after scroll stops
              wheelVelRef.current *= 0.95;

              // Use EITHER the cylinder spin velocity OR wheel velocity (whichever is larger)
              const spinSpeed = Math.abs(velocityRef.current) * 100;
              const combinedSpeed = Math.max(spinSpeed, wheelVelRef.current * 100);
              const isActive = combinedSpeed > 0.5;

              particlesRef.current.forEach((particle) => {
                const userData = particle.userData;
                const targetOpacity = Math.max(
                  isActive ? Math.min(combinedSpeed * 5, 0.95) : 0,
                  0.18  // ambient floor — particles always faintly visible
                );
                const currentOpacity = particle.program.uniforms.uOpacity.value as number;
                particle.program.uniforms.uOpacity.value =
                  currentOpacity + (targetOpacity - currentOpacity) * 0.15;

                if (isActive) {
                  const rotationOffset = velocityRef.current * userData.speed * 1.5;
                  const newBaseAngle = userData.baseAngle + rotationOffset;
                  userData.baseAngle = newBaseAngle;

                  const segments = particleConfig.segments;
                  const positions = particle.geometry.attributes.position.data as Float32Array;
                  for (let j = 0; j <= segments; j++) {
                    const t = j / segments;
                    const angle = newBaseAngle + userData.angleSpan * t;
                    positions[j * 3] = Math.cos(angle) * userData.radius;
                    positions[j * 3 + 1] = userData.baseY;
                    positions[j * 3 + 2] = Math.sin(angle) * userData.radius;
                  }
                  particle.geometry.attributes.position.needsUpdate = true;
                }
              });
            }

            renderer.render({ scene, camera });
          };
          animate();
        }
      };
      img.onerror = () => {
        console.error("Failed to load image:", imageSrc);
        loadedImages++;
        if (loadedImages === numImages) setIsLoading(false);
      };
      img.src = imageSrc;
    });

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("wheel", onWheel);
      // Only kill Hero-owned triggers — never touch other sections'
      heroTriggers.forEach((t) => t.kill());
      mainTl?.kill();
    };
  }, []);

  return (
    <>
      {/* Loading overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center">
          <div className="w-10 h-10 rounded-full border border-white/20 border-t-white animate-spin" />
        </div>
      )}

      {/* WebGL canvas — fixed, covers full viewport */}
      <div className="fixed inset-0 w-full h-svh z-0">
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ display: "block" }}
        />
      </div>

      {/* Perspective text overlays */}
      <div className="fixed inset-0 pointer-events-none z-10 text-white">
        {perspectives.map((perspective, index) => (
          <div
            key={index}
            ref={(el) => { textRefs.current[index] = el; }}
            className={`absolute text-center opacity-0 max-md:w-full ${getPositionClasses(perspective.position)}`}
          >
            <h2 className="font-serif italic text-6xl font-light max-md:text-3xl leading-[1] text-balance">
              {perspective.title}
            </h2>
            <p className="font-ui text-lg font-light max-md:text-sm opacity-50 mt-3 leading-snug text-balance">
              {perspective.description}
            </p>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="fixed bottom-8 right-8 z-10 pointer-events-none">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1" className="text-white/60">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
          <span className="text-xs font-ui text-white/40 tracking-widest uppercase">Scroll</span>
        </div>
      </div>

      {/* Scroll spacer — drives the GSAP ScrollTrigger via native window scroll */}
      <div ref={containerRef} style={{ height: "500svh" }} />
    </>
  );
}
