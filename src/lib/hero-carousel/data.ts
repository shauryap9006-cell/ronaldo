import type { Perspective } from './types';

const prefix = process.env.NEXT_PUBLIC_BASE_PATH || "";

// 12 CR7 images across all career eras — matches the original repo's image count
export const images = [
  `${prefix}/images/sporting/Cristiano_Ronaldo_at_Sporting_Lisbon.jpg`,
  `${prefix}/images/ronaldoyoungmanunited/numCr7_numgoats_numcristiano_numfootball_nummanchesterunited.jpg`,
  `${prefix}/images/ronaldoyoungmanunited/105130972550267220.jpg`,
  `${prefix}/images/realmadrid/Real_Madrid.jpg`,
  `${prefix}/images/realmadrid/13088655160826974.jpg`,
  `${prefix}/images/realmadrid/15270086239000138.jpg`,
  `${prefix}/images/realmadrid/662169951489613469.jpg`,
  `${prefix}/images/juventus/Cristiano_Ronaldo_Juve_Wallpaper.jpg`,
  `${prefix}/images/juventus/Juventus_C_F_.jpg`,
  `${prefix}/images/alnassar/numronaldo_numalnassr.jpg`,
  `${prefix}/images/alnassar/230246599695742689.jpg`,
  `${prefix}/images/gallery/gallery-028.jpg`,
];

// Cinematic perspective text overlays — shown as the cylinder rotates
export const perspectives: Perspective[] = [
  {
    title: 'Born to be Greatest',
    description: 'A boy from Madeira who became the greatest footballer alive',
    position: 'top',
  },
  {
    title: 'Every era, every record',
    description: 'From Old Trafford to the Bernabéu — one relentless pursuit',
    position: 'center',
  },
  {
    title: 'Five Ballons. Five Leagues.',
    description: 'No player has ever dominated the game like this',
    position: 'center',
  },
  {
    title: 'Cristiano Ronaldo',
    description: 'The Greatest of All Time · 971+ goals · 37 trophies',
    position: 'bottom',
  },
];

// Cylinder dimensions
export const cylinderConfig = {
  radius: 2.5,
  height: 2.0,
  radialSegments: 64,
  heightSegments: 1,
};

export const particleConfig = {
  numParticles: 12,
  particleRadius: 3.3,
  segments: 20,
  angleSpan: 0.3,
};

export const imageConfig = {
  width: 1024,
  height: 1024,
};
