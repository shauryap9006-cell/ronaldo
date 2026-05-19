import type { Perspective } from './types';

// 12 CR7 images across all career eras — matches the original repo's image count
export const images = [
  '/images/sporting/Cristiano_Ronaldo_at_Sporting_Lisbon.jpg',
  '/images/ronaldoyoungmanunited/numCr7_numgoats_numcristiano_numfootball_nummanchesterunited.jpg',
  '/images/ronaldoyoungmanunited/105130972550267220.jpg',
  '/images/realmadrid/Real_Madrid.jpg',
  '/images/realmadrid/13088655160826974.jpg',
  '/images/realmadrid/15270086239000138.jpg',
  '/images/realmadrid/662169951489613469.jpg',
  '/images/juventus/Cristiano_Ronaldo_Juve_Wallpaper.jpg',
  '/images/juventus/Juventus_C_F_.jpg',
  '/images/alnassar/numronaldo_numalnassr.jpg',
  '/images/alnassar/230246599695742689.jpg',
  '/images/gallery/gallery-028.jpg',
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
