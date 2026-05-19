'use client';

import React from 'react';
import FlowArt, { FlowSection } from '@/components/ui/story-scroll';
import Image from 'next/image';

const CLUBS = [
  {
    id: 'sporting',
    name: 'Sporting CP',
    years: '2002 — 2003',
    motto: 'The Spark',
    description: 'A teenage prodigy steps onto the world stage. One match against Manchester United changed everything, leaving Sir Alex Ferguson convinced he couldn\'t leave Lisbon without him.',
    bg: '#006633',
    images: [
      '/images/sporting/Cristiano_Ronaldo_at_Sporting_Lisbon.jpg',
      '/images/sporting/31877109856800021.jpg',
      '/images/ronaldo/era-sporting/cr7-sporting-2003-last.jpg',
      '/images/clubs/stadiums/estadio-alvalade.jpg'
    ],
    positions: ['50% 15%', '50% 20%', '50% 15%', '50% 50%'],
    stats: ['31 Games', '5 Goals', '1 Supercup']
  },
  {
    id: 'manutd1',
    name: 'Manchester United',
    years: '2003 — 2009, 2021 — 2022',
    motto: 'The Prodigy',
    description: 'Under the mentorship of Sir Alex, the boy became a legend. Reclaiming the historic No. 7 shirt across two legendary stints, conquering three Premier Leagues, his first Champions League, and first Ballon d\'Or.',
    bg: '#DA291C',
    images: [
      '/images/ronaldoyoungmanunited/numCr7_numgoats_numcristiano_numfootball_nummanchesterunited.jpg',
      '/images/ronaldoyoungmanunited/105130972550267220.jpg',
      '/images/ronaldoyoungmanunited/537969118008756315.jpg',
      '/images/clubs/stadiums/old-trafford-night.jpg'
    ],
    positions: ['50% 20%', '50% 15%', '50% 10%', '50% 50%'],
    stats: ['346 Games', '145 Goals', '3 Premier Leagues', '1 UCL']
  },
  {
    id: 'madrid',
    name: 'Real Madrid',
    years: '2009 — 2018',
    motto: 'The Greatest',
    description: '450 goals in 438 games. Four Champions League titles in five years. The peak of footballing immortality at the Santiago Bernabéu.',
    bg: '#1C2C5B',
    images: [
      '/images/realmadrid/Real_Madrid.jpg',
      '/images/realmadrid/115404809195765206.jpg',
      '/images/realmadrid/909586456008915789.jpg',
      '/images/clubs/stadiums/estadio-bernabeu-night.jpg'
    ],
    positions: ['50% 10%', '50% 15%', '50% 20%', '50% 50%'],
    stats: ['438 Games', '450 Goals', '4 UCLs', '4 Ballon d\'Ors']
  },
  {
    id: 'juventus',
    name: 'Juventus',
    years: '2018 — 2021',
    motto: 'The Conqueror',
    description: 'Mastering the art of Italian football. Two Serie A titles and becoming the first player to be top scorer in England, Spain, and Italy.',
    bg: '#0a0a0a',
    images: [
      '/images/juventus/Cristiano_Ronaldo_Juve_Wallpaper.jpg',
      '/images/juventus/56858014032779888.jpg',
      '/images/juventus/604889793736982518.jpg',
      '/images/clubs/stadiums/juventus-allianz-stadium.jpg'
    ],
    positions: ['50% 10%', '50% 15%', '50% 15%', '50% 50%'],
    stats: ['134 Games', '101 Goals', '2 Serie A', '1 MVP']
  },
  {
    id: 'alnassr',
    name: 'Al Nassr',
    years: '2023 — Present',
    motto: 'The Pioneer',
    description: 'Leading a global footballing revolution. 35 league goals in 2023/24 — a Saudi Pro League record. First player to be top scorer in 4 different major leagues. 113 goals in 120 games and counting.',
    bg: '#C9A84C',
    images: [
      '/images/alnassar/numronaldo_numalnassr.jpg',
      '/images/alnassar/230246599695742689.jpg',
      '/images/alnassar/283726845274017673.jpg',
      '/images/clubs/stadiums/mrsool-park-alnassr.jpg'
    ],
    positions: ['50% 15%', '50% 10%', '50% 15%', '50% 50%'],
    stats: ['120 Games', '113 Goals', '1 Arab Cup', 'Saudi Record']
  }
];

export default function HorizontalEraTimeline() {
  return (
    <FlowArt aria-label="Cristiano Ronaldo Club Career">
      {CLUBS.map((club, idx) => (
        <FlowSection 
          key={club.id} 
          aria-label={club.name}
          style={{ backgroundColor: club.bg, color: '#fff' }}
          className="relative font-sans border-b border-white/5"
        >
          {/* Header Info */}
          <div className="flex justify-between items-start pt-4 relative z-10">
            <div className="flex flex-col gap-1">
              <p className="font-ui text-[10px] font-bold uppercase tracking-[0.4em] opacity-60">
                Chapter 0{idx + 1}
              </p>
              <p className="font-ui text-sm font-medium tracking-wider opacity-90">{club.years}</p>
            </div>
            <div className="text-right">
              <h3 className="font-display text-xl md:text-3xl uppercase tracking-[0.2em]">{club.motto}</h3>
            </div>
          </div>

          <hr className="my-[2vw] border-none border-t border-white/10" />

          {/* Main Content Spread (Title/Story Left, Images Right) */}
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-12 items-center flex-1 py-2 relative z-10">
            
            {/* Story & Stats Panel */}
            <div className={`flex-[0.8] text-left w-full flex flex-col justify-center h-full ${idx === 1 ? 'order-2 lg:order-2' : 'order-2 lg:order-1'}`}>
              <h1 className="font-display text-[clamp(2rem,4.8vw,6.5rem)] font-bold leading-[0.85] uppercase tracking-tighter mb-4">
                {club.name.split(' ').map((word, i) => (
                  <React.Fragment key={i}>
                    {word}<br />
                  </React.Fragment>
                ))}
              </h1>
              
              <p className="font-ui text-xs lg:text-sm font-normal leading-relaxed opacity-75 text-pretty mb-6 max-w-[45ch]">
                {club.description}
              </p>

              {/* Dynamic Stats Row inside the Story Panel so it NEVER gets cut off or overlapped */}
              <div className="flex flex-wrap gap-6 lg:gap-8 mt-2">
                {club.stats.map((stat, sIdx) => {
                  const parts = stat.split(' ');
                  const val = parts[0];
                  const label = parts.slice(1).join(' ');
                  return (
                    <div key={sIdx} className="flex flex-col">
                      <p className="font-display text-[clamp(1.2rem,2.2vw,2rem)] leading-none tracking-tighter font-bold">{val}</p>
                      <p className="font-body text-[7px] uppercase tracking-[0.2em] opacity-50 mt-1 font-bold">{label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Collage Display Panel */}
            <div className={`flex-[1.6] w-full h-[40vh] lg:h-[52vh] ${idx === 1 ? 'order-1 lg:order-1' : 'order-1 lg:order-2'}`}>
              
              {/* CHAPTER 1: SPORTING CP (STAGGERED TALL COLUMNS) */}
              {idx === 0 && (
                <div className="w-full h-full flex gap-3 py-1">
                  <div className="flex-1 h-[95%] rounded-3xl relative overflow-hidden border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] group self-center transition-transform duration-500 hover:-translate-y-2">
                    <Image 
                      src={club.images[0]} 
                      alt={club.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                      sizes="25vw"
                      style={{ objectPosition: club.positions[0] }}
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  </div>
                  <div className="flex-1 h-[88%] rounded-3xl relative overflow-hidden border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] group self-start mt-4 transition-transform duration-500 hover:-translate-y-2">
                    <Image 
                      src={club.images[1]} 
                      alt={club.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                      sizes="25vw"
                      style={{ objectPosition: club.positions[1] }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  </div>
                  <div className="flex-1 h-[88%] rounded-3xl relative overflow-hidden border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] group self-end mb-4 transition-transform duration-500 hover:-translate-y-2">
                    <Image 
                      src={club.images[2]} 
                      alt={club.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                      sizes="25vw"
                      style={{ objectPosition: club.positions[2] }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  </div>
                </div>
              )}

              {/* CHAPTER 2: MANCHESTER UNITED (FLIPPED COMPACT COLLAGE) */}
              {idx === 1 && (
                <div className="w-full h-full flex gap-3 py-1">
                  {/* Left Column: Big Portrait Card */}
                  <div className="w-[62%] h-full relative rounded-3xl overflow-hidden border border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] group">
                    <Image 
                      src={club.images[0]} 
                      alt={club.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                      sizes="35vw"
                      style={{ objectPosition: club.positions[0] }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </div>
                  
                  {/* Right Column: Stack of Two Tall Portrait Cards */}
                  <div className="w-[38%] h-full flex flex-col justify-between gap-3">
                    <div className="w-full h-[48%] relative rounded-2xl overflow-hidden border border-white/10 shadow-xl group">
                      <Image 
                        src={club.images[1]} 
                        alt={club.name}
                        fill
                        className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                        sizes="20vw"
                        style={{ objectPosition: club.positions[1] }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                    <div className="w-full h-[48%] relative rounded-2xl overflow-hidden border border-white/10 shadow-xl group">
                      <Image 
                        src={club.images[2]} 
                        alt={club.name}
                        fill
                        className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                        sizes="20vw"
                        style={{ objectPosition: club.positions[2] }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                  </div>
                </div>
              )}

              {/* CHAPTER 3: REAL MADRID (CINEMATIC TRIPLE STAGGERED PANELS) */}
              {idx === 2 && (
                <div className="w-full h-full flex gap-3 py-1">
                  <div className="flex-1 h-[88%] rounded-3xl relative overflow-hidden border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] group self-start transition-transform duration-500 hover:-translate-y-2">
                    <Image 
                      src={club.images[0]} 
                      alt={club.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                      sizes="25vw"
                      style={{ objectPosition: club.positions[0] }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  </div>
                  <div className="flex-1 h-[98%] rounded-3xl relative overflow-hidden border border-white/10 shadow-[0_24px_48px_rgba(0,0,0,0.5)] group self-center ring-2 ring-white/10 transition-transform duration-500 hover:-translate-y-2">
                    <Image 
                      src={club.images[1]} 
                      alt={club.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                      sizes="25vw"
                      style={{ objectPosition: club.positions[1] }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  </div>
                  <div className="flex-1 h-[88%] rounded-3xl relative overflow-hidden border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] group self-end transition-transform duration-500 hover:-translate-y-2">
                    <Image 
                      src={club.images[2]} 
                      alt={club.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                      sizes="25vw"
                      style={{ objectPosition: club.positions[2] }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  </div>
                </div>
              )}

              {/* CHAPTER 4: JUVENTUS (BOW-TIE PORTRAIT STAGGERED SHOWCASE) */}
              {idx === 3 && (
                <div className="w-full h-full flex gap-3 py-1 items-center justify-between">
                  {/* Left: Smaller Symmetrical Portrait Card */}
                  <div className="w-[28%] h-[82%] self-end mb-4 rounded-3xl relative overflow-hidden border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] group transition-transform duration-500 hover:-translate-y-2">
                    <Image 
                      src={club.images[1]} 
                      alt={club.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                      sizes="20vw"
                      style={{ objectPosition: club.positions[1] }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                  
                  {/* Center: Dominant Main Showcase Card (Perfectly fits tall phone wallpaper!) */}
                  <div className="w-[40%] h-[98%] self-center rounded-3xl relative overflow-hidden border border-white/15 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] ring-2 ring-white/10 group transition-transform duration-500 hover:-translate-y-2">
                    <Image 
                      src={club.images[0]} 
                      alt={club.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                      sizes="30vw"
                      style={{ objectPosition: club.positions[0] }}
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  </div>
                  
                  {/* Right: Smaller Symmetrical Portrait Card */}
                  <div className="w-[28%] h-[82%] self-start mt-4 rounded-3xl relative overflow-hidden border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] group transition-transform duration-500 hover:-translate-y-2">
                    <Image 
                      src={club.images[2]} 
                      alt={club.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                      sizes="20vw"
                      style={{ objectPosition: club.positions[2] }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                </div>
              )}

              {/* CHAPTER 5: AL NASSR (OVERLAPPING SCRAPBOOK STACKS) */}
              {idx === 4 && (
                <div className="w-full h-full relative flex items-center justify-center">
                  {/* Huge Central Image */}
                  <div className="w-[72%] h-[95%] relative rounded-3xl overflow-hidden border border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] group z-0">
                    <Image 
                      src={club.images[0]} 
                      alt={club.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 60vw, 35vw"
                      style={{ objectPosition: club.positions[0] }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </div>
                  
                  {/* Overlapping Polaroid 1 */}
                  <div className="absolute left-[0vw] bottom-[2vh] w-[28%] aspect-[4/5] rounded-3xl overflow-hidden border-[6px] border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.6)] group rotate-[-8deg] hover:rotate-[0deg] hover:scale-[1.03] hover:z-20 transition-transform duration-500 bg-zinc-950">
                    <Image 
                      src={club.images[1]} 
                      alt={club.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      sizes="15vw"
                      style={{ objectPosition: club.positions[1] }}
                    />
                  </div>

                  {/* Overlapping Polaroid 2 */}
                  <div className="absolute right-[0vw] top-[2vh] w-[28%] aspect-[4/5] rounded-3xl overflow-hidden border-[6px] border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.6)] group rotate-[8deg] hover:rotate-[0deg] hover:scale-[1.03] hover:z-20 transition-transform duration-500 bg-zinc-950">
                    <Image 
                      src={club.images[2]} 
                      alt={club.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      sizes="15vw"
                      style={{ objectPosition: club.positions[2] }}
                    />
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Bottom spacing to ensure overlap leaves empty breathing room */}
          <div className="h-[2vh]" />
        </FlowSection>
      ))}
    </FlowArt>
  );
}
