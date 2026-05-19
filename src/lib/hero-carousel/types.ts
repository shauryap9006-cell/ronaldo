import type { Mesh } from 'ogl';

export interface Perspective {
  title: string;
  description?: string;
  position:
    | 'top'
    | 'top-left'
    | 'left'
    | 'right'
    | 'center'
    | 'top-right'
    | 'bottom'
    | 'bottom-left'
    | 'bottom-right';
}

export interface CylinderConfig {
  radius: number;
  height: number;
  radialSegments: number;
  heightSegments: number;
}

export interface ParticleConfig {
  numParticles: number;
  particleRadius: number;
  segments: number;
  angleSpan: number;
}

export interface ParticleUserData {
  baseAngle: number;
  angleSpan: number;
  baseY: number;
  speed: number;
  radius: number;
}

export interface ParticleMesh extends Mesh {
  userData: ParticleUserData;
}

export interface CameraAnimation {
  x: number;
  y: number;
  z: number;
  rotY: number;
}
