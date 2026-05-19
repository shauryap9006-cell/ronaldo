"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Inline GLSL shaders to avoid Next.js loader configuration issues
const VERTEX_SHADER = `
varying vec2 vUv;

attribute vec3 aPosition;
attribute float aIndex;
attribute vec4 aTextureCoords;

uniform float uCurrentPage;
uniform float uPageThickness;
uniform float uPageWidth;
uniform float uPageHeight;
uniform float uMeshCount;
uniform float uTime;
uniform float uProgress;
uniform float uSplitProgress;
uniform float uPageSpacing;

uniform float uScrollY;
uniform float uMaxX;
uniform float uSpeedY;

varying vec4 vTextureCoords;
varying float vIndex;
varying float vRotationProgress;
varying vec3 vPosition;

mat3 getYrotationMatrix(float angle)
{
    return mat3(
        cos(angle), 0.0, sin(angle),
        0.0, 1.0, 0.0,
        -sin(angle), 0.0, cos(angle)
    );
}

mat3 getXrotationMatrix(float angle)
{
    return mat3(
        1.0, 0.0, 0.0,
        0.0, cos(angle), -sin(angle),
        0.0, sin(angle), cos(angle)
    );
}

float remap(float value, float originMin, float originMax)
{
    return clamp((value - originMin) / (originMax - originMin), 0.0, 1.0);
}

float getXwave(float x)
{
    return sin(x * 2.0) * 0.4;
}

void main()
{     
    float PI = 3.14159265359;

    // Define the rotation center
    vec3 rotationCenter = vec3(-uPageWidth * 0.5, 0.0, 0.0);
    
    // Translate position to make rotation center the origin
    vec3 translatedPosition = position - rotationCenter;    
    
    float rotationAcclerationProgress = remap(uProgress, 0.0, 0.3);
    
    float delayBeforeStart = (aIndex / uMeshCount);
    float localRotAccelerationProgress = clamp((rotationAcclerationProgress - delayBeforeStart), 0.0, 1.0);

    float yAngle = -(position.x * 0.2 * smoothstep(0.0, 0.3, rotationAcclerationProgress) - rotationAcclerationProgress * 2.0 * PI - localRotAccelerationProgress * 2.0 * PI);

    float fullSpeedRotationAngle = remap(uProgress, 0.3, 0.7);
    yAngle += fullSpeedRotationAngle * 4.2 * PI;    

    float stackingAngle = remap(uProgress, 0.7, 1.0);
    
    yAngle += position.x * 0.2 * stackingAngle + (1.0 - localRotAccelerationProgress) * 2.0 * PI * stackingAngle + PI * 1.7 * stackingAngle;

    float pageCrumple = (aIndex - (uMeshCount - 1.0) * 0.5) * smoothstep(0.8, 1.0, stackingAngle) * ((uPageWidth - translatedPosition.x - 1.0) * 0.01);
    
    translatedPosition.z += pageCrumple * (1.0 - uSplitProgress);
    
    float pageCrumpleAngle = (aIndex - (uMeshCount - 1.0) * 0.5) * smoothstep(0.8, 1.0, stackingAngle) * ((-pow(translatedPosition.x, 2.0)) * 0.002);
    yAngle += pageCrumpleAngle;

    float stackingPages = (uMeshCount - aIndex) * uPageThickness * smoothstep(0.8, 1.0, stackingAngle);
    
    translatedPosition.z += stackingPages * (1.0 - uSplitProgress);

    yAngle -= pageCrumpleAngle * uSplitProgress;
    yAngle -= uSplitProgress * PI * 0.4;
    
    translatedPosition.z += uSplitProgress * uPageSpacing * (- (aIndex - (uMeshCount - 1.0) * 0.5));        

    // Z Scroll logic
    float boxCenterZ = uPageSpacing * (- (aIndex - (uMeshCount - 1.0) * 0.5));        
    
    float maxZ = uMeshCount * (uPageSpacing + uPageThickness) * 0.5;

    // Apply wrapping logic to the box center
    float centerZProgress = boxCenterZ - uScrollY;
    float wrappedCenterZ = mod(centerZProgress + maxZ, 2.0 * maxZ) - maxZ - getXwave((position.y + uPageHeight * 0.5) / uPageHeight) * clamp(uSpeedY * 2.0, -2.0, 2.0); 
    
    // Calculate the offset to apply to all vertices of this box
    float zOffset = wrappedCenterZ - boxCenterZ;
    
    translatedPosition.z += zOffset;
    
    vec3 rotatedPosition = getYrotationMatrix(yAngle) * translatedPosition;        

    rotatedPosition.z -= uSplitProgress;

    float initialRotationProgress = remap(uProgress, 0.0, 0.15);

    // Translate back to original coordinate system
    rotatedPosition += rotationCenter;
    rotatedPosition.x += initialRotationProgress * uPageWidth * 0.5; // Adjust X position to align pages correctly        

    float xAngle = -PI * 0.2 * initialRotationProgress;
    xAngle += uSplitProgress * PI * 0.2;
    
    vec3 newPosition = getXrotationMatrix(xAngle) * rotatedPosition;

    vec4 modelPosition = modelMatrix * instanceMatrix * vec4(newPosition, 1.0);        
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectedPosition = projectionMatrix * viewPosition;
    gl_Position = projectedPosition;    

    vUv = uv;    
    vTextureCoords = aTextureCoords;
    vIndex = aIndex;
    vRotationProgress = localRotAccelerationProgress;
}
`;

const FRAGMENT_SHADER = `
varying vec2 vUv;
varying vec4 vTextureCoords;
uniform sampler2D uAtlas;

varying float vIndex;
varying float vRotationProgress;

void main()
{            
    // Get UV coordinates for this image from the uniform array
    float xStart = vTextureCoords.x;
    float xEnd = vTextureCoords.y;
    float yStart = vTextureCoords.z;
    float yEnd = vTextureCoords.w;

    vec2 atlasUV = vec2(
        mix(xStart, xEnd, vUv.x),
        mix(yStart, yEnd, 1.0 - vUv.y)
    );

    if(vRotationProgress == 0.0 && vIndex != 0.0)
    {
        discard;
    }
    
    // Sample the texture
    vec4 color = texture2D(uAtlas, atlasUV);
    
    gl_FragColor = color;
}
`;

interface ImageInfo {
  width: number;
  height: number;
  aspectRatio: number;
  uvs: {
    xStart: number;
    xEnd: number;
    yStart: number;
    yEnd: number;
  };
}

interface WebGLMagazineProps {
  images?: string[];
}

const DEFAULT_IMAGES = [
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-sporting/cr7-sporting-2001-debut.jpg`,
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2003-first-game.jpg`,
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2008-ucl-trophy.jpg`,
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2009-unveil.jpg`,
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2011-record.jpg`,
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2014-ucl-decima.jpg`,
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2016-ucl-cardiff.jpg`,
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2018-ucl-kyiv.jpg`,
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-juventus/cr7-juve-black-kit.jpg`,
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-youthful.jpg`,
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-euros2016-trophy.jpg`,
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-captain-armband.jpg`,
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/magazine-covers/mag-cover-06.jpg`,
];

export default function WebGLMagazine({
  images = DEFAULT_IMAGES,
}: WebGLMagazineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    let isDestroyed = false;
    const canvasElement = canvasRef.current;
    const containerElement = containerRef.current;

    // Dimensions setup
    let width = containerElement.clientWidth;
    let height = containerElement.clientHeight;

    // Three.js Scene, Camera & Renderer
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 100);
    camera.position.z = 6;
    scene.add(camera);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasElement,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));

    // Clock
    const clock = new THREE.Clock();

    // Magazine configuration
    const meshCount = 30;
    const pageThickness = 0.01;
    const pageSpacing = 1.0;
    const pageDimensions = { width: 2, height: 3 };

    let sizes = { width: 0, height: 0 };
    const setSizes = () => {
      const fov = camera.fov * (Math.PI / 180);
      const viewHeight = camera.position.z * Math.tan(fov / 2) * 2;
      const viewWidth = viewHeight * camera.aspect;
      sizes = { width: viewWidth, height: viewHeight };
    };
    setSizes();

    let material: THREE.ShaderMaterial;
    let instancedMesh: THREE.InstancedMesh;
    let atlasTexture: THREE.Texture | null = null;
    let gsapCtx: gsap.Context | null = null;

    // Load Texture Atlas and initialize meshes
    const initMagazine = async () => {
      if (isDestroyed) return;

      // Load images into promises
      const imagePromises = images.map((path) => {
        return new Promise<HTMLImageElement>((resolve) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = () => {
            const fallback = new Image();
            fallback.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='512' height='512' viewBox='0 0 512 512'><rect width='100%' height='100%' fill='%23111'/><text x='50%' y='50%' font-family='sans-serif' font-size='24' fill='%23C9A84C' dominant-baseline='middle' text-anchor='middle'>CR7</text></svg>";
            fallback.onload = () => resolve(fallback);
          };
          img.src = path;
        });
      });

      const loadedImages = await Promise.all(imagePromises);
      if (isDestroyed) return;

      const atlasWidth = Math.max(...loadedImages.map((img) => img.width));
      let totalHeight = 0;
      loadedImages.forEach((img) => {
        totalHeight += img.height;
      });

      const atlasCanvas = document.createElement("canvas");
      atlasCanvas.width = atlasWidth;
      atlasCanvas.height = totalHeight;
      const ctx = atlasCanvas.getContext("2d");

      if (!ctx) return;

      let currentY = 0;
      const imageInfos: ImageInfo[] = loadedImages.map((img) => {
        const aspectRatio = img.width / img.height;
        ctx.drawImage(img, 0, currentY);

        const info = {
          width: img.width,
          height: img.height,
          aspectRatio,
          uvs: {
            xStart: 0,
            xEnd: img.width / atlasWidth,
            yStart: 1 - currentY / totalHeight,
            yEnd: 1 - (currentY + img.height) / totalHeight,
          },
        };
        currentY += img.height;
        return info;
      });

      atlasTexture = new THREE.Texture(atlasCanvas);
      atlasTexture.needsUpdate = true;

      // Create Material
      material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
        uniforms: {
          uProgress: new THREE.Uniform(0),
          uSplitProgress: new THREE.Uniform(0),
          uPageThickness: new THREE.Uniform(pageThickness),
          uPageWidth: new THREE.Uniform(pageDimensions.width),
          uPageHeight: new THREE.Uniform(pageDimensions.height),
          uMeshCount: new THREE.Uniform(meshCount),
          uTime: new THREE.Uniform(0),
          uAtlas: new THREE.Uniform(atlasTexture),
          uScrollY: { value: 0 },
          uSpeedY: { value: 0 },
          uPageSpacing: new THREE.Uniform(pageSpacing),
        },
      });

      // Geometry creation
      const geometry = new THREE.BoxGeometry(
        pageDimensions.width,
        pageDimensions.height,
        pageThickness,
        50,
        50,
        1
      );

      // Create Instanced Mesh
      instancedMesh = new THREE.InstancedMesh(geometry, material, meshCount);

      const aTextureCoords = new Float32Array(meshCount * 4);
      const aIndex = new Float32Array(meshCount);

      const dummy = new THREE.Object3D();
      for (let i = 0; i < meshCount; i++) {
        const imageIndex = i % imageInfos.length;
        aTextureCoords[i * 4 + 0] = imageInfos[imageIndex].uvs.xStart;
        aTextureCoords[i * 4 + 1] = imageInfos[imageIndex].uvs.xEnd;
        aTextureCoords[i * 4 + 2] = imageInfos[imageIndex].uvs.yStart;
        aTextureCoords[i * 4 + 3] = imageInfos[imageIndex].uvs.yEnd;
        aIndex[i] = i;

        dummy.position.set(0, 0, 0);
        dummy.updateMatrix();
        instancedMesh.setMatrixAt(i, dummy.matrix);
      }
      instancedMesh.instanceMatrix.needsUpdate = true;

      instancedMesh.geometry.setAttribute(
        "aTextureCoords",
        new THREE.InstancedBufferAttribute(aTextureCoords, 4)
      );
      instancedMesh.geometry.setAttribute(
        "aIndex",
        new THREE.InstancedBufferAttribute(aIndex, 1)
      );

      scene.add(instancedMesh);
      setIsLoading(false);

      if (isDestroyed) {
        scene.clear();
        geometry.dispose();
        material.dispose();
        if (atlasTexture) atlasTexture.dispose();
        return;
      }

      // --- SCROLL PROGRESS FEED ---
      // DOM structure from MagazineSection:
      //   <div style="height:300vh">        ← outer, provides scroll space  (2 levels up)
      //     <div style="position:sticky">   ← inner sticky wrapper           (1 level up)
      //       <section ref={containerRef}>  ← containerElement               (this)
      // We must trigger on the OUTER 300vh div. The sticky div has height:100vh
      // so "bottom bottom" fires immediately → progress always jumps to 1.
      const outerScrollSpace =
        containerElement.parentElement?.parentElement ||
        containerElement.parentElement ||
        containerElement;

      gsapCtx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: outerScrollSpace,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,           // smooth 1s lag for cinematic feel
          onUpdate: (self) => {
            if (isDestroyed || !material) return;

            const progress = self.progress;

            // Map the first 15% of scroll progress to opening the book
            const openProgress = THREE.MathUtils.clamp(progress / 0.15, 0, 1);
            gsap.to(material.uniforms.uProgress, {
              value: openProgress,
              duration: 0.1,
              overwrite: "auto",
            });

            // Map 15% to 25% of scroll progress to splitting the pages
            const splitProgress = THREE.MathUtils.clamp((progress - 0.15) / 0.1, 0, 1);
            gsap.to(material.uniforms.uSplitProgress, {
              value: splitProgress,
              duration: 0.1,
              overwrite: "auto",
            });

            // Map the remaining 75% of scroll progress to flipping through the pages
            const spinProgress = THREE.MathUtils.clamp((progress - 0.25) / 0.75, 0, 1);
            const totalScrollSpan = meshCount * pageSpacing;
            const targetY = spinProgress * totalScrollSpan * 0.75;

            gsap.to(material.uniforms.uScrollY, {
              value: targetY,
              duration: 0.45,
              ease: "power2.out",
              overwrite: "auto",
            });
          },
        });
      }, containerElement);
    };

    initMagazine().then(() => {
      if (!isDestroyed) {
        animationFrameId = requestAnimationFrame(tick);
      }
    });

    // Resize Handler
    const onResize = () => {
      if (!containerElement) return;
      width = containerElement.clientWidth;
      height = containerElement.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      setSizes();

      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", onResize);

    // Animation Render Loop
    let isVisible = false;
    let animationFrameId = 0;
    let prevScrollY = 0;

    const io = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting; },
      { threshold: 0.01 }
    );
    if (containerElement) io.observe(containerElement);

    const tick = () => {
      if (isDestroyed) return;

      if (isVisible) {
        const elapsedTime = clock.getElapsedTime();

        if (material) {
          material.uniforms.uTime.value = elapsedTime;

          // Calculate dynamic velocity (delta changes in uScrollY value)
          const currentScrollY = material.uniforms.uScrollY.value;
          const velocity = currentScrollY - prevScrollY;
          prevScrollY = currentScrollY;

          // Smooth out and decay the page-bending wave velocity parameter in shader
          material.uniforms.uSpeedY.value = gsap.utils.interpolate(
            material.uniforms.uSpeedY.value,
            velocity,
            0.1
          );
        }

        renderer.render(scene, camera);
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    // Clean up on component unmount
    return () => {
      isDestroyed = true;
      isVisible = false;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      io.disconnect();
      window.removeEventListener("resize", onResize);

      if (gsapCtx) gsapCtx.revert(); // properly clears pins and ScrollTriggers

      // Proactively tear down any ScrollTriggers matching this container to avoid duplicate nested pin spacers
      ScrollTrigger.getAll().forEach((st) => {
        if (
          st.trigger === containerElement ||
          st.trigger === containerElement.parentElement ||
          st.trigger === containerElement.parentElement?.parentElement
        ) {
          st.kill(true);
        }
      });

      // Explicit WebGL resources memory release
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh || object instanceof THREE.InstancedMesh)) return;

        if (object.geometry) object.geometry.dispose();

        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach((mat) => mat.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
      scene.clear(); // Prevents duplicate ghost meshes across React strict mode remounts

      if (atlasTexture) atlasTexture.dispose();
      renderer.dispose();
    };
  }, [images]);

  return (
    <section
      ref={containerRef}
      id="cr7-story-section"
      className="relative w-full h-screen bg-[#050505] overflow-hidden select-none"
    >
      {/* 3D Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block z-10" />

      {/* Loading overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-[#050505] z-30 flex flex-col items-center justify-center gap-4">
          <div className="w-12 h-12 border-2 border-[#C9A84C]/20 border-t-[#C9A84C] rounded-full animate-spin" />
          <p className="text-[10px] tracking-[0.4em] uppercase text-white/50 animate-pulse">
            Readying 3D WebGL Scene...
          </p>
        </div>
      )}

      {/* Floating Cinematic Overlay Contents */}
      {!isLoading && (
        <>
          {/* Header */}
          <div className="absolute top-[8vmax] left-1/2 -translate-x-1/2 z-20 text-center pointer-events-none w-full px-6">
            <p className="text-[9px] tracking-[0.6em] uppercase text-[#C9A84C] mb-2 font-display">Interactive Showcase</p>
            <h2 className="font-display text-4xl md:text-6xl text-white/95 uppercase tracking-[0.1em]">The CR7 Story</h2>
            <p className="mt-3 text-[9px] tracking-[0.4em] uppercase text-white/40 font-body">Scroll down to unfold the 3D chronicle</p>
          </div>

          {/* Footer controls indicators */}
          <div className="absolute bottom-[6vmax] left-1/2 -translate-x-1/2 z-20 text-center pointer-events-none w-full px-6 flex flex-col items-center gap-3">
            <div className="flex items-center gap-2 text-[9px] uppercase tracking-widest text-[#C9A84C]/80 bg-[#050505]/95 border border-white/5 px-4 py-2 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Scroll-Locked Archive</span>
            </div>
            <p className="text-[8px] tracking-[0.3em] uppercase text-white/20">
              Pages bend dynamically with your scroll speed
            </p>
          </div>
        </>
      )}
    </section>
  );
}
