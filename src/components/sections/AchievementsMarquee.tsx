"use client";

/**
 * AchievementsMarquee — compositor-thread CSS marquee, zero rAF overhead.
 */

const ACHIEVEMENTS = [
  "971+ CAREER GOALS",
  "5× BALLON D'OR WINNER",
  "5× CHAMPIONS LEAGUE WINNER",
  "EUROPEAN CHAMPION — EURO 2016",
  "UCL ALL-TIME TOP SCORER · 140 GOALS",
  "MOST INTERNATIONAL GOALS IN HISTORY · 143",
  "MOST INTERNATIONAL CAPS IN HISTORY · 226",
  "REAL MADRID ALL-TIME TOP SCORER · 450 GOALS",
  "4× EUROPEAN GOLDEN SHOE",
  "NATIONS LEAGUE WINNER · 2019 & 2025",
  "3× PREMIER LEAGUE CHAMPION",
  "2× LA LIGA CHAMPION",
  "2× SERIE A CHAMPION",
  "FIRST TO SCORE IN 6 EUROPEAN CHAMPIONSHIPS",
  "FIRST TOP SCORER IN 4 DIFFERENT MAJOR LEAGUES",
];

const Item = ({ text }: { text: string }) => (
  <div className="flex items-center gap-8 shrink-0">
    <span className="font-display text-xl md:text-3xl text-white opacity-20 tracking-wider whitespace-nowrap">
      {text}
    </span>
    <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] opacity-50 shrink-0" />
  </div>
);

export default function AchievementsMarquee() {
  return (
    <div className="relative w-full bg-[#050505] py-4 border-y border-white/5 overflow-hidden">
      <div className="flex whitespace-nowrap" aria-hidden="true">
        <div className="flex gap-16 items-center px-10 marquee-track">
          {ACHIEVEMENTS.map((text, i) => <Item key={i} text={text} />)}
          {ACHIEVEMENTS.map((text, i) => <Item key={`d-${i}`} text={text} />)}
        </div>
      </div>

      <style>{`
        .marquee-track {
          animation: marqueeScroll 60s linear infinite;
          will-change: transform;
        }
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }
      `}</style>
    </div>
  );
}
