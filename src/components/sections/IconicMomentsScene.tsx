"use client";

import { Canvas, type ThreeEvent, useFrame, useThree } from "@react-three/fiber";
import { Environment, Loader, useGLTF, useTexture } from "@react-three/drei";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import {
  DoubleSide,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  Object3D,
  ShaderMaterial,
  Vector2,
} from "three";
import gsap from "gsap";

// ─── FIX 1: AlwaysInvalidate removed; frameloop="always" already handles this ───

function GridPlaneLight({
  targetCenterUv,
}: {
  targetCenterUv: React.MutableRefObject<Vector2>;
}) {
  const meshRef = useRef<Mesh>(null);
  const uniforms = useMemo(
    () => ({
      uGridScale: { value: 28.0 },
      uLineWidth: { value: 0.5 },
      uEdgeWidth: { value: 0.14 },
      uEdgeAmp: { value: 1.35 },
      uCenterRadius: { value: 0.22 },
      uCenterAmp: { value: 0.9 },
      uCenter: { value: new Vector2(0.5, 0.5) },
      uTime: { value: 0.0 },
      uScrollSpeed: { value: 0.01 },
      uResolution: { value: new Vector2(1, 1) },
    }),
    [],
  );

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const material = mesh.material as ShaderMaterial;
    material.uniforms.uTime.value = state.clock.getElapsedTime();
    (material.uniforms.uCenter.value as Vector2).lerp(targetCenterUv.current, 0.08);
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -5.2]}>
      <planeGeometry args={[18, 18, 512, 512]} />
      <shaderMaterial
        attach="material"
        args={[
          {
            uniforms,
            vertexShader: `
              varying vec2 vUv;
              uniform float uEdgeWidth;
              uniform float uEdgeAmp;
              uniform float uCenterRadius;
              uniform float uCenterAmp;
              uniform vec2 uCenter;

              void main() {
                vUv = uv;
                vec3 p = position;
                float dEdge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
                float edgeMask = 1.0 - smoothstep(0.0, uEdgeWidth, dEdge);
                float dCenter = distance(vUv, uCenter);
                float centerMask = 1.0 - smoothstep(0.0, uCenterRadius, dCenter);
                float zOffset = edgeMask * uEdgeAmp + centerMask * uCenterAmp;
                p.z += zOffset;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
              }
            `,
            fragmentShader: `
              varying vec2 vUv;
              uniform float uGridScale;
              uniform float uLineWidth;
              uniform float uTime;
              uniform float uScrollSpeed;
              uniform vec2 uResolution;

              float gridLine(float coord, float width) {
                float fw = fwidth(coord);
                float p = abs(fract(coord - 0.5) - 0.5);
                return 1.0 - smoothstep(width * fw, (width + 1.0) * fw, p);
              }

              void main() {
                vec2 uv = (vUv + vec2(uTime * uScrollSpeed, 0.0)) * uGridScale;
                float gx = gridLine(uv.x, uLineWidth);
                float gy = gridLine(uv.y, uLineWidth);
                float g = max(gx, gy);
                vec3 base = vec3(1.0);
                vec3 line = vec3(0.0);
                vec3 col = mix(base, line, g * 0.18);
                gl_FragColor = vec4(col, 1.0);
              }
            `,
            side: DoubleSide,
          },
        ]}
      />
    </mesh>
  );
}

function HelmetModelInstance({ sphereAngleRef }: { sphereAngleRef: React.MutableRefObject<number> }) {
  const helmet = useGLTF(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/models/helmet.glb`);
  const scene = useMemo(() => helmet.scene.clone(true), [helmet.scene]);
  const modelRef = useRef<THREE.Group>(null);
  const baseRotation = useMemo(() => ({ x: Math.PI / 8, y: Math.PI / 2 }), []);
  const glassMaterial = useMemo(
    () =>
      new MeshPhysicalMaterial({
        thickness: 0.9,
        roughness: 0.0,
        metalness: 1,
        ior: 1.9,
        clearcoat: 0.1,
        clearcoatRoughness: 1.1,
        color: "transparent",
        transparent: true,
        depthWrite: true,
        side: DoubleSide,
      }),
    [],
  );

  useEffect(() => {
    scene.traverse((object) => {
      if (object instanceof Mesh) {
        object.scale.set(0.7, 0.7, 0.7);
        object.material = glassMaterial;
        object.material.needsUpdate = true;
      }
    });
  }, [scene, glassMaterial]);

  useFrame(() => {
    const obj = modelRef.current;
    if (!obj) return;
    obj.rotation.x = baseRotation.x;
    obj.rotation.y = baseRotation.y - sphereAngleRef.current;
  });

  return <primitive ref={modelRef} object={scene} rotation={[baseRotation.x, baseRotation.y, 0]} />;
}

function RubensModelInstance({ sphereAngleRef }: { sphereAngleRef: React.MutableRefObject<number> }) {
  const helmet = useGLTF(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/models/rubens.glb`);
  const scene = useMemo(() => helmet.scene.clone(true), [helmet.scene]);
  const modelRef = useRef<THREE.Group>(null);
  const baseRotation = useMemo(() => ({ x: Math.PI / 8, y: Math.PI / 2 }), []);
  const glassMaterial = useMemo(
    () =>
      new MeshPhysicalMaterial({
        color: "#613309",
        metalness: 0.9,
        roughness: 0.3,
        envMapIntensity: 0.1,
        clearcoat: 0.3,
        clearcoatRoughness: 0.4,
      }),
    [],
  );

  useEffect(() => {
    scene.traverse((object) => {
      if (object instanceof Mesh) {
        object.scale.set(0.045, 0.045, 0.045);
        object.material = glassMaterial;
        object.material.needsUpdate = true;
      }
    });
  }, [scene, glassMaterial]);

  useFrame(() => {
    const obj = modelRef.current;
    if (!obj) return;
    obj.rotation.x = baseRotation.x;
    obj.rotation.y = baseRotation.y - sphereAngleRef.current;
  });

  return (
    <group ref={modelRef} rotation={[baseRotation.x, baseRotation.y, 0]}>
      <primitive object={scene} position={[0.2, 0, -0.1]} />
    </group>
  );
}

function HelmetModel({
  sphereAngleRef,
  shapeMode,
}: {
  sphereAngleRef: React.MutableRefObject<number>;
  shapeMode: "sphere" | "tube" | "rubens";
}) {
  return (
    <>
      {shapeMode === "rubens" ? (
        <RubensModelInstance sphereAngleRef={sphereAngleRef} />
      ) : (
        <HelmetModelInstance sphereAngleRef={sphereAngleRef} />
      )}
    </>
  );
}

function ImageSphere({
  spinVelocityXRef,
  spinVelocityYRef,
  angleXRef,
  angleYRef,
  isDraggingRef,
  snapActiveRef,
  snapTargetXRef,
  snapTargetYRef,
  onTileDirs,
  onHoverStart,
  onHoverMove,
  onHoverEnd,
  shapeMode,
  tubeScrollCurrent,
}: {
  spinVelocityXRef: React.MutableRefObject<number>;
  spinVelocityYRef: React.MutableRefObject<number>;
  angleXRef: React.MutableRefObject<number>;
  angleYRef: React.MutableRefObject<number>;
  isDraggingRef: React.MutableRefObject<boolean>;
  snapActiveRef: React.MutableRefObject<boolean>;
  snapTargetXRef: React.MutableRefObject<number>;
  snapTargetYRef: React.MutableRefObject<number>;
  onTileDirs: (dirs: Array<{ x: number; y: number; z: number }>) => void;
  onHoverStart: (projectName: string, event: ThreeEvent<PointerEvent>) => void;
  onHoverMove: (event: ThreeEvent<PointerEvent>) => void;
  onHoverEnd: () => void;
  shapeMode: "sphere" | "tube" | "rubens";
  tubeScrollCurrent: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<Group>(null);
  const meshRefs = useRef<Array<Mesh | null>>([]);
  const lastInteractionTimeRef = useRef(Date.now());

  // FIX 2: Keep shapeMode in a ref so useFrame sees the latest value without stale closures
  const shapeModeRef = useRef(shapeMode);
  useEffect(() => { shapeModeRef.current = shapeMode; }, [shapeMode]);

  const imageUrls = useMemo(
    () => [
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-sporting/cr7-sporting-2001-debut.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-sporting/cr7-sporting-2002-action.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-sporting/cr7-sporting-2003-last.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2003-first-game.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2007-goal.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2008-ballon.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2008-ucl-trophy.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-2/cr7-mu2-2021-return.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-2/cr7-mu2-goal.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2009-unveil.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2011-record.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2014-ucl-decima.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2016-ucl-cardiff.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2018-ucl-kyiv.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-white-kit-portrait.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-juventus/cr7-juve-2018-unveil.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-juventus/cr7-juve-2020-action.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-juventus/cr7-juve-black-kit.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-alnassr/cr7-an-2023-unveil.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-alnassr/cr7-an-yellow-kit.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-alnassr/cr7-an-goal.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-youthful.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-euros2016-trophy.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-world-record-goal.jpg`,
    ],
    [],
  );

  const textures = useTexture(imageUrls);

  const projectNames = useMemo(() => {
    const bp = process.env.NEXT_PUBLIC_BASE_PATH || "";
    const fileToName: Record<string, string> = Object.fromEntries([
      [`${bp}/images/ronaldo/era-sporting/cr7-sporting-2001-debut.jpg`, "Sporting CP Debut (2001)"],
      [`${bp}/images/ronaldo/era-sporting/cr7-sporting-2002-action.jpg`, "Sporting CP Action (2002)"],
      [`${bp}/images/ronaldo/era-sporting/cr7-sporting-2003-last.jpg`, "Last Sporting CP Match (2003)"],
      [`${bp}/images/ronaldo/era-manutd-1/cr7-mu-2003-first-game.jpg`, "Man United Debut (2003)"],
      [`${bp}/images/ronaldo/era-manutd-1/cr7-mu-2007-goal.jpg`, "Premier League Dominance (2007)"],
      [`${bp}/images/ronaldo/era-manutd-1/cr7-mu-2008-ballon.jpg`, "First Ballon d'Or (2008)"],
      [`${bp}/images/ronaldo/era-manutd-1/cr7-mu-2008-ucl-trophy.jpg`, "Champions League Title (2008)"],
      [`${bp}/images/ronaldo/era-manutd-2/cr7-mu2-2021-return.jpg`, "Old Trafford Return (2021)"],
      [`${bp}/images/ronaldo/era-manutd-2/cr7-mu2-goal.jpg`, "Epic United Goal (2022)"],
      [`${bp}/images/ronaldo/era-realmadrid/cr7-rm-2009-unveil.jpg`, "Real Madrid Unveiling (2009)"],
      [`${bp}/images/ronaldo/era-realmadrid/cr7-rm-2011-record.jpg`, "Record-Breaking Pace (2011)"],
      [`${bp}/images/ronaldo/era-realmadrid/cr7-rm-2014-ucl-decima.jpg`, "La Decima Champion (2014)"],
      [`${bp}/images/ronaldo/era-realmadrid/cr7-rm-2016-ucl-cardiff.jpg`, "UCL Cardiff Triumph (2016)"],
      [`${bp}/images/ronaldo/era-realmadrid/cr7-rm-2018-ucl-kyiv.jpg`, "UCL Champions Three-Peat (2018)"],
      [`${bp}/images/ronaldo/era-realmadrid/cr7-rm-white-kit-portrait.jpg`, "Real Madrid Legend"],
      [`${bp}/images/ronaldo/era-juventus/cr7-juve-2018-unveil.jpg`, "Juventus Arrival (2018)"],
      [`${bp}/images/ronaldo/era-juventus/cr7-juve-2020-action.jpg`, "Serie A Striker (2020)"],
      [`${bp}/images/ronaldo/era-juventus/cr7-juve-black-kit.jpg`, "Juventus Scudetto (2019)"],
      [`${bp}/images/ronaldo/era-alnassr/cr7-an-2023-unveil.jpg`, "Al Nassr Arrival (2023)"],
      [`${bp}/images/ronaldo/era-alnassr/cr7-an-yellow-kit.jpg`, "Saudi Pro League Action (2023)"],
      [`${bp}/images/ronaldo/era-alnassr/cr7-an-goal.jpg`, "Ongoing Greatness (2024)"],
      [`${bp}/images/ronaldo/era-portugal/cr7-pt-youthful.jpg`, "Early Portugal Days (2004)"],
      [`${bp}/images/ronaldo/era-portugal/cr7-pt-euros2016-trophy.jpg`, "Euro 2016 Champion"],
      [`${bp}/images/ronaldo/era-portugal/cr7-pt-world-record-goal.jpg`, "International Goal King (130+)"],
    ]);
    return imageUrls.map((url) => fileToName[url] ?? url);
  }, [imageUrls]);

  const radius = 4.25;
  const tubeRadius = 4.0;
  const rubensRadius = 3.6;
  const tileW = 0.72;
  const tileH = 1.0;
  const tileCount = 96;

  const tiles = useMemo(() => {
    const out: Array<{
      spherePos: [number, number, number];
      sphereRot: [number, number, number];
      tubePos: [number, number, number];
      tubeRot: [number, number, number];
      rubensPos: [number, number, number];
      rubensRot: [number, number, number];
      texIndex: number;
    }> = [];

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const n = Math.max(1, tileCount);
    const cols = 6;
    const totalRows = Math.ceil(tileCount / cols);
    const ySpacing = 1.1;

    for (let i = 0; i < n; i++) {
      const texIndex = i % imageUrls.length;

      const tSphere = n <= 1 ? 0.5 : i / (n - 1);
      const ySphere = 1 - tSphere * 2;
      const rSphere = Math.sqrt(Math.max(0, 1 - ySphere * ySphere));
      const thetaSphere = goldenAngle * i;
      const sx = Math.cos(thetaSphere) * rSphere * radius;
      const sy = ySphere * radius * 0.92;
      const sz = Math.sin(thetaSphere) * rSphere * radius;
      const yawSphere = Math.atan2(sx, sz);
      const pitchSphere = -Math.atan2(sy, Math.hypot(sx, sz));
      const sRot: [number, number, number] = [pitchSphere, yawSphere, 0];

      const col = i % cols;
      const row = Math.floor(i / cols);
      const rowOffset = row % 2 === 0 ? 0 : 0.5;
      const thetaTube = ((col + rowOffset) / cols) * Math.PI * 2;
      const tx = Math.cos(thetaTube) * tubeRadius;
      const ty = (row - (totalRows - 1) / 2) * ySpacing;
      const tz = Math.sin(thetaTube) * tubeRadius;
      const rTube: [number, number, number] = [0, -(thetaTube + Math.PI / 2), 0];

      const strand = i % 2;
      const tRubens = i / n;
      const thetaRubens = tRubens * Math.PI * 8 + strand * Math.PI;
      const rx = Math.cos(thetaRubens) * rubensRadius;
      const ry = (tRubens - 0.5) * 16.0;
      const rz = Math.sin(thetaRubens) * rubensRadius;
      const rRubens: [number, number, number] = [0, -(thetaRubens + Math.PI / 2), 0];

      out.push({
        spherePos: [sx, sy, sz],
        sphereRot: sRot,
        tubePos: [tx, ty, tz],
        tubeRot: rTube,
        rubensPos: [rx, ry, rz],
        rubensRot: rRubens,
        texIndex,
      });
    }
    return out;
  }, [imageUrls.length, radius, tubeRadius, rubensRadius, tileCount]);

  useEffect(() => {
    onTileDirs(
      tiles.map((tile) => {
        let pos = tile.spherePos;
        if (shapeMode === "tube") pos = tile.tubePos;
        else if (shapeMode === "rubens") pos = tile.rubensPos;
        const len = Math.hypot(pos[0], pos[1], pos[2]) || 1;
        return { x: pos[0] / len, y: pos[1] / len, z: pos[2] / len };
      }),
    );
  }, [onTileDirs, tiles, shapeMode]);

  const wrapPi = useCallback((a: number) => {
    const twoPi = Math.PI * 2;
    let v = (a + Math.PI) % twoPi;
    if (v < 0) v += twoPi;
    return v - Math.PI;
  }, []);

  const stepAngle = useCallback(
    (current: number, target: number, alpha: number, wrap: boolean) => {
      const diff = wrap ? wrapPi(target - current) : target - current;
      return current + diff * alpha;
    },
    [wrapPi],
  );

  useFrame((_state, dt) => {
    // FIX 2: Read from ref so no stale closure
    const mode = shapeModeRef.current;

    const damping = 0.92;
    spinVelocityXRef.current *= Math.pow(damping, dt * 60);
    spinVelocityYRef.current *= Math.pow(damping, dt * 60);
    spinVelocityXRef.current = Math.max(-3.0, Math.min(3.0, spinVelocityXRef.current));
    spinVelocityYRef.current = Math.max(-3.0, Math.min(3.0, spinVelocityYRef.current));

    angleXRef.current += spinVelocityXRef.current * dt;
    angleYRef.current += spinVelocityYRef.current * dt;

    // Auto-rotation: tube and rubens revolve continuously; sphere auto-spins after idle
    if (isDraggingRef.current || snapActiveRef.current) {
      lastInteractionTimeRef.current = Date.now();
    } else {
      const inactiveTime = Date.now() - lastInteractionTimeRef.current;
      if (mode === "sphere") {
        if (inactiveTime > 3000) {
          const ramp = Math.min(1.0, (inactiveTime - 3000) / 1000);
          angleYRef.current += 0.08 * ramp * dt;
        }
      } else {
        // Tube / rubens: constant base revolution (slows during drag via velocity damping)
        angleYRef.current += 0.25 * dt;
      }
    }

    if (mode === "sphere") {
      const maxPitch = 0.9;
      if (angleXRef.current > maxPitch) angleXRef.current = maxPitch;
      if (angleXRef.current < -maxPitch) angleXRef.current = -maxPitch;

      if (snapActiveRef.current && !isDraggingRef.current) {
        const alpha = 1 - Math.pow(0.92, dt * 60);
        angleXRef.current = stepAngle(angleXRef.current, snapTargetXRef.current, alpha, false);
        angleYRef.current = stepAngle(angleYRef.current, snapTargetYRef.current, alpha, true);
        if (Math.abs(wrapPi(snapTargetYRef.current - angleYRef.current)) < 0.0025) snapActiveRef.current = false;
      }
    }

    const group = groupRef.current;
    if (group) {
      if (mode === "sphere") {
        group.rotation.x = angleXRef.current;
        group.rotation.y = angleYRef.current;
        group.position.y += (0 - group.position.y) * 0.1;
      } else {
        group.rotation.x += (0 - group.rotation.x) * 0.1;
        group.rotation.y = angleYRef.current;

        // Infinite scroll wrap — keep both current and target in sync so the wrap is seamless
        const loopHeight = 16.0;
        if (tubeScrollCurrent.current > loopHeight / 2) {
          tubeScrollCurrent.current -= loopHeight;
        } else if (tubeScrollCurrent.current < -loopHeight / 2) {
          tubeScrollCurrent.current += loopHeight;
        }

        group.position.y += (-tubeScrollCurrent.current - group.position.y) * 0.12;
      }
    }

    tiles.forEach((tile, index) => {
      const mesh = meshRefs.current[index];
      if (!mesh) return;

      let targetPos = tile.spherePos;
      let targetRot = tile.sphereRot;

      if (mode === "tube") {
        targetPos = tile.tubePos;
        targetRot = tile.tubeRot;
      } else if (mode === "rubens") {
        targetPos = tile.rubensPos;
        targetRot = tile.rubensRot;
      }

      const lerpSpeed = 0.08;
      mesh.position.x += (targetPos[0] - mesh.position.x) * lerpSpeed;
      mesh.position.y += (targetPos[1] - mesh.position.y) * lerpSpeed;
      mesh.position.z += (targetPos[2] - mesh.position.z) * lerpSpeed;
      mesh.rotation.x += (targetRot[0] - mesh.rotation.x) * lerpSpeed;
      mesh.rotation.y += (targetRot[1] - mesh.rotation.y) * lerpSpeed;
      mesh.rotation.z += (targetRot[2] - mesh.rotation.z) * lerpSpeed;
    });
  });

  return (
    <group ref={groupRef}>
      {tiles.map(({ texIndex }, index) => {
        const projectName = projectNames[texIndex] ?? "";
        return (
          <mesh
            key={index}
            ref={(obj) => { if (obj) meshRefs.current[index] = obj; }}
            onPointerOver={(e) => { e.stopPropagation(); onHoverStart(projectName, e); }}
            onPointerMove={(e) => { e.stopPropagation(); onHoverMove(e); }}
            onPointerOut={(e) => { e.stopPropagation(); onHoverEnd(); }}
          >
            <planeGeometry args={[tileW, tileH]} />
            <meshBasicMaterial map={textures[texIndex]} toneMapped={false} side={DoubleSide} />
          </mesh>
        );
      })}
    </group>
  );
}

export function IconicMomentsScene() {
  const [shapeMode, setShapeMode] = useState<"sphere" | "tube" | "rubens">("tube");
  const containerRef = useRef<HTMLDivElement>(null);
  const targetCenterUv = useRef(new Vector2(0.5, 0.5));

  const sphereSpinVelocityX = useRef(0);
  const sphereSpinVelocityY = useRef(0);
  const sphereAngleX = useRef(0);
  const sphereAngleY = useRef(0);

  const isDraggingRef = useRef(false);
  const dragPointerIdRef = useRef<number | null>(null);
  const dragLastXRef = useRef(0);
  const dragLastYRef = useRef(0);
  const dragLastTRef = useRef(0);

  const tileDirsRef = useRef<Array<{ x: number; y: number; z: number }>>([]);
  const snapActiveRef = useRef(false);
  const snapTargetXRef = useRef(0);
  const snapTargetYRef = useRef(0);
  const snapWheelTimeoutRef = useRef<number | null>(null);

  const tubeScrollCurrent = useRef(0);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  const lastScrollY = useRef(0);

  // FIX 3: Keep shapeMode in a ref so the ScrollTrigger effect never re-runs
  const shapeModeRef = useRef(shapeMode);
  useEffect(() => { shapeModeRef.current = shapeMode; }, [shapeMode]);

  // NOTE: Global window scroll listener removed.
  // Scroll interaction is handled exclusively via onWheel on the container div,
  // which avoids firing when the section is off-screen and eliminates the
  // bottom-boundary freeze when window.scrollY stops changing.

  const tooltipElRef = useRef<HTMLDivElement>(null);
  const tooltipTarget = useRef({ x: 0, y: 0 });
  const tooltipCurrent = useRef({ x: 0, y: 0 });

  const cursorElRef = useRef<HTMLDivElement>(null);
  const cursorTarget = useRef({ x: 0, y: 0 });
  const cursorCurrent = useRef({ x: 0, y: 0 });
  const cursorActive = useRef(false);

  // FIX 8: Merge cursor + tooltip into a single RAF loop (was two separate loops)
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      // Cursor lerp
      const cursorEl = cursorElRef.current;
      if (cursorEl) {
        const lerp = 0.14;
        cursorCurrent.current.x += (cursorTarget.current.x - cursorCurrent.current.x) * lerp;
        cursorCurrent.current.y += (cursorTarget.current.y - cursorCurrent.current.y) * lerp;
        cursorEl.style.transform = `translate3d(${(cursorCurrent.current.x + 8).toFixed(2)}px, ${(cursorCurrent.current.y + 8).toFixed(2)}px, 0) translate(-50%, -50%)`;
        cursorEl.style.opacity = cursorActive.current ? "1" : "0";
      }
      // Tooltip lerp
      const tooltipEl = tooltipElRef.current;
      if (tooltipEl) {
        const lerp = 0.18;
        tooltipCurrent.current.x += (tooltipTarget.current.x - tooltipCurrent.current.x) * lerp;
        tooltipCurrent.current.y += (tooltipTarget.current.y - tooltipCurrent.current.y) * lerp;
        tooltipEl.style.transform = `translate3d(${(tooltipCurrent.current.x + 12).toFixed(2)}px, ${(tooltipCurrent.current.y - 18).toFixed(2)}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const setTooltipFromClientPoint = useCallback((clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    tooltipTarget.current = { x: clientX - rect.left, y: clientY - rect.top };
  }, []);

  const onImageHoverStart = useCallback((projectName: string, event: ThreeEvent<PointerEvent>) => {
    if (isDraggingRef.current) return;
    setHoveredProject(projectName);
    setTooltipFromClientPoint(event.nativeEvent.clientX, event.nativeEvent.clientY);
  }, [setTooltipFromClientPoint]);

  const onImageHoverMove = useCallback((event: ThreeEvent<PointerEvent>) => {
    if (isDraggingRef.current) return;
    setTooltipFromClientPoint(event.nativeEvent.clientX, event.nativeEvent.clientY);
  }, [setTooltipFromClientPoint]);

  const onImageHoverEnd = useCallback(() => setHoveredProject(null), []);

  const onPointerEnter = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    cursorTarget.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    cursorCurrent.current = { ...cursorTarget.current };
    cursorActive.current = true;
  }, []);

  const onPointerMove = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    if (isDraggingRef.current && dragPointerIdRef.current === event.pointerId) {
      const dx = event.clientX - dragLastXRef.current;
      const dy = event.clientY - dragLastYRef.current;
      const dtMs = event.timeStamp - dragLastTRef.current;

      dragLastXRef.current = event.clientX;
      dragLastYRef.current = event.clientY;
      dragLastTRef.current = event.timeStamp;

      const dragToAngle = 0.003;
      const deltaYaw = dx * dragToAngle;
      const deltaPitch = -dy * dragToAngle;

      if (shapeModeRef.current === "sphere") {
        sphereAngleY.current += deltaYaw;
        sphereAngleX.current += deltaPitch;
        const maxPitch = 0.9;
        if (sphereAngleX.current > maxPitch) sphereAngleX.current = maxPitch;
        if (sphereAngleX.current < -maxPitch) sphereAngleX.current = -maxPitch;
      } else {
        sphereAngleY.current += deltaYaw;
        tubeScrollCurrent.current += dy * 0.015;
      }

      if (dtMs > 0) {
        const dt = dtMs / 1000;
        sphereSpinVelocityX.current = Math.max(-4.0, Math.min(4.0, deltaPitch / dt));
        sphereSpinVelocityY.current = Math.max(-4.0, Math.min(4.0, deltaYaw / dt));
      }
    }

    cursorTarget.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    const uvX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const uvY = 1 - Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    const cx = 0.5 + (uvX - 0.5) * 0.4;
    const cy = 0.5 + (uvY - 0.5) * 0.4;
    targetCenterUv.current.set(cx, cy);
  }, []);

  const onPointerDown = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    snapActiveRef.current = false;
    isDraggingRef.current = true;
    dragPointerIdRef.current = event.pointerId;
    dragLastXRef.current = event.clientX;
    dragLastYRef.current = event.clientY;
    dragLastTRef.current = event.timeStamp;
    setHoveredProject(null);
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { }
  }, []);

  const requestSnap = useCallback(() => {
    const dirs = tileDirsRef.current;
    if (!dirs.length || shapeModeRef.current !== "sphere") return;
    const currentPitch = sphereAngleX.current;
    const currentYaw = sphereAngleY.current;
    let bestCost = Number.POSITIVE_INFINITY;
    let bestPitch = currentPitch;
    let bestYaw = currentYaw;

    const wrapPi = (a: number) => {
      const twoPi = Math.PI * 2;
      let v = (a + Math.PI) % twoPi;
      return (v < 0 ? v + twoPi : v) - Math.PI;
    };

    dirs.forEach((v) => {
      const desiredYaw = Math.atan2(-v.x, v.z);
      const desiredPitch = Math.atan2(v.y, Math.hypot(v.x, v.z));
      if (desiredPitch > 0.9 || desiredPitch < -0.9) return;
      const dy = wrapPi(desiredYaw - currentYaw);
      const cost = dy * dy + (desiredPitch - currentPitch) ** 2 * 1.4;
      if (cost < bestCost) {
        bestCost = cost;
        bestPitch = desiredPitch;
        bestYaw = currentYaw + dy;
      }
    });
    snapTargetXRef.current = bestPitch;
    snapTargetYRef.current = bestYaw;
    snapActiveRef.current = true;
  }, []);

  const endDrag = useCallback((event?: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const pid = dragPointerIdRef.current;
    dragPointerIdRef.current = null;
    if (event && pid != null) { try { event.currentTarget.releasePointerCapture(pid); } catch { } }
    requestSnap();
  }, [requestSnap]);

  const onPointerLeave = useCallback(() => {
    targetCenterUv.current.set(0.5, 0.5);
    cursorActive.current = false;
    onImageHoverEnd();
    endDrag();
  }, [endDrag, onImageHoverEnd]);

  const onWheel = useCallback((event: React.WheelEvent<HTMLDivElement>) => {
    if (shapeModeRef.current === "sphere") sphereSpinVelocityY.current += event.deltaY * 0.004;
    else tubeScrollCurrent.current += event.deltaY * 0.006;
    if (snapWheelTimeoutRef.current != null) window.clearTimeout(snapWheelTimeoutRef.current);
    snapWheelTimeoutRef.current = window.setTimeout(() => { if (!isDraggingRef.current) requestSnap(); }, 140);
  }, [requestSnap]);

  return (
    <div
      className="sceneRoot sceneRoot--light"
      ref={containerRef}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerDown={onPointerDown}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={onPointerLeave}
      onWheel={onWheel}
    >
      <Canvas
        frameloop="always"
        // FIX 9: Cap pixel ratio to 2 — prevents 4× render cost on high-DPI screens
        gl={{ antialias: true }}
        onCreated={({ gl, camera }) => {
          gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
          camera.lookAt(0, 0, 0);
        }}
        camera={{ position: [0, 0, 6.5], fov: 50 }}
      >
        <Suspense fallback={null}>
          {/* FIX 1: AlwaysInvalidate removed — frameloop="always" is sufficient */}
          <ambientLight intensity={0.65} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <Environment preset="studio" blur={10.5} />
          <ImageSphere
            spinVelocityXRef={sphereSpinVelocityX}
            spinVelocityYRef={sphereSpinVelocityY}
            angleXRef={sphereAngleX}
            angleYRef={sphereAngleY}
            isDraggingRef={isDraggingRef}
            snapActiveRef={snapActiveRef}
            snapTargetXRef={snapTargetXRef}
            snapTargetYRef={snapTargetYRef}
            onTileDirs={(dirs) => { tileDirsRef.current = dirs; }}
            onHoverStart={onImageHoverStart}
            onHoverMove={onImageHoverMove}
            onHoverEnd={onImageHoverEnd}
            shapeMode={shapeMode}
            tubeScrollCurrent={tubeScrollCurrent}
          />
          <HelmetModel sphereAngleRef={sphereAngleY} shapeMode={shapeMode} />
        </Suspense>
      </Canvas>
      <div className="whiteEdgeGradient" aria-hidden="true" />
      {/* stopPropagation prevents the parent onPointerDown from calling setPointerCapture,
          which was intercepting all subsequent pointer events and blocking button clicks */}
      <div
        className="bottomNav"
        role="navigation"
        onPointerDown={(e) => e.stopPropagation()}
      >
        {(["tube", "sphere", "rubens"] as const).map((m) => (
          <button key={m} className={shapeMode === m ? "isActive" : ""} onClick={() => setShapeMode(m)}>
            {m.charAt(0).toUpperCase() + m.slice(1)}
          </button>
        ))}
      </div>
      {hoveredProject && <div className="projectTooltip" ref={tooltipElRef}>{hoveredProject}</div>}
      <div className="customCursor" ref={cursorElRef} />
      <Loader />
    </div>
  );
}

useGLTF.preload(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/models/helmet.glb`);
useGLTF.preload(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/models/rubens.glb`);