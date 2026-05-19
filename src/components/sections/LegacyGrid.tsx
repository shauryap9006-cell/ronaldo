"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// ── Grid cards ──────────────────────────────────────────────────────────────
const ITEMS = [
  {
    title: "MENTALITY",
    desc: "The obsession with perfection that redefined professionalism.",
    img: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-white-kit-portrait.jpg`,
    size: "large",
  },
  {
    title: "7",
    desc: "More than a number. A brand. A legacy.",
    value: "CR7",
    size: "small",
  },
  {
    title: "CLUTCH",
    desc: "The man for the biggest moments in football history.",
    img: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2008-ucl-trophy.jpg`,
    size: "medium",
  },
  {
    title: "PHYSICALITY",
    desc: "Defying age and gravity with every leap.",
    img: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-juventus/cr7-juve-black-kit.jpg`,
    size: "medium",
  },
  {
    title: "LEADERSHIP",
    desc: "Leading a nation to glory in 2016.",
    img: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-euros2016-trophy.jpg`,
    size: "small",
  },
  {
    title: "THE GOAT",
    desc: "The debate is over. The numbers speak for themselves.",
    img: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-alnassr/cr7-an-captain.jpg`,
    size: "large",
  },
];

// ── Marquee photo pool ───────────────────────────────────────────────────────
const MARQUEE_PHOTOS = [
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-sporting/cr7-sporting-2001-debut.jpg`, label: "Sporting Debut · 2001" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2003-first-game.jpg`, label: "Man Utd Debut · 2003" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2008-ballon.jpg`, label: "First Ballon d'Or · 2008" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2008-ucl-trophy.jpg`, label: "UCL Winner · 2008" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2009-unveil.jpg`, label: "Real Madrid · 2009" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2014-ucl-decima.jpg`, label: "La Décima · 2014" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2016-ucl-cardiff.jpg`, label: "UCL Cardiff · 2016" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2018-ucl-kyiv.jpg`, label: "UCL Kyiv · 2018" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-white-kit-portrait.jpg`, label: "Real Madrid Legend" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-juventus/cr7-juve-2018-unveil.jpg`, label: "Juventus · 2018" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-juventus/cr7-juve-black-kit.jpg`, label: "Scudetto · 2019" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-alnassr/cr7-an-2023-unveil.jpg`, label: "Al Nassr · 2023" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-alnassr/cr7-an-yellow-kit.jpg`, label: "Saudi Pro League" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-euros2016-trophy.jpg`, label: "Euro 2016 Champion" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-world-record-goal.jpg`, label: "International King" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/celebrations/cr7-celebration-01.jpg`, label: "SIUUU!" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/celebrations/cr7-celebration-02.jpg`, label: "The Celebration" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/celebrations/cr7-celebration-03.jpg`, label: "The Icon" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/celebrations/cr7-celebration-04.jpg`, label: "Pure Joy" },
  { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-bernabeu-crowd.jpg`, label: "Bernabéu Roars" },
];

// ── Individual marquee row ────────────────────────────────────────────────────
interface MarqueeRowProps {
  photos: typeof MARQUEE_PHOTOS;
  direction: "left" | "right";
  speed: number; // seconds for one full loop
}

function MarqueeRow({ photos, direction, speed }: MarqueeRowProps) {
  // Duplicate once → seamless CSS loop (track is 2× wide, translate 50%)
  const doubled = [...photos, ...photos];
  const cls = direction === "left" ? "marquee-track-left" : "marquee-track-right";

  return (
    <div className="flex overflow-hidden">
      <div
        className={`flex gap-4 shrink-0 ${cls}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((photo, i) => (
          <div
            key={i}
            className="relative shrink-0 w-[260px] h-[160px] rounded-2xl overflow-hidden border border-white/[0.06] group cursor-pointer"
          >
            <Image
              src={photo.src}
              alt={photo.label}
              fill
              sizes="260px"
              className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
            />
            {/* Label on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-3">
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#C9A84C] font-medium leading-tight">
                {photo.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Infinite marquee block ────────────────────────────────────────────────────
function InfiniteMarquee() {
  const rowA = MARQUEE_PHOTOS;
  const rowB = [...MARQUEE_PHOTOS].reverse();

  return (
    <div className="relative mt-24 w-full overflow-hidden select-none">
      {/* Edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
        style={{ background: "linear-gradient(to right, #080808 0%, transparent 100%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
        style={{ background: "linear-gradient(to left, #080808 0%, transparent 100%)" }}
      />

      {/* Row A — left */}
      <MarqueeRow photos={rowA} direction="left" speed={38} />

      {/* Hairline divider */}
      <div className="my-3 w-full h-px bg-white/5" aria-hidden="true" />

      {/* Row B — right */}
      <MarqueeRow photos={rowB} direction="right" speed={46} />

      {/* Keyframes injected inline — avoids global CSS file dependency */}
      <style>{`
        @keyframes marquee-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .marquee-track-left  {
          animation: marquee-left  linear infinite;
          will-change: transform;
        }
        .marquee-track-right {
          animation: marquee-right linear infinite;
          will-change: transform;
        }
        .marquee-track-left:hover,
        .marquee-track-right:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────
export default function LegacyGrid() {
  return (
    <section className="relative w-full bg-[#080808] py-32 overflow-hidden">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <p className="font-ui text-[10px] tracking-[0.5em] uppercase text-[#C9A84C]/60 mb-4 font-semibold">Legacy</p>
          <h2 className="font-display text-6xl md:text-8xl text-white/90 leading-none">
            BUILT FOR <br /> <span className="text-[#C9A84C]">ETERNITY</span>
          </h2>
          <p className="font-serif italic text-white/30 text-xl md:text-2xl mt-5 font-light">
            The numbers, the trophies, the records. A career beyond comparison.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {ITEMS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className={`relative overflow-hidden rounded-3xl border border-white/5 group ${item.size === "large" ? "md:col-span-2 md:row-span-2" :
                  item.size === "medium" ? "md:row-span-2" : ""
                }`}
            >
              {item.img ? (
                <div className="absolute inset-0">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-700 group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                </div>
              ) : (
                <div className="absolute inset-0 bg-[#C9A84C]/5 flex items-center justify-center">
                  <span className="font-display text-[10rem] opacity-5 text-white">{item.value}</span>
                </div>
              )}

              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <p className="text-[10px] tracking-[0.4em] uppercase text-[#C9A84C] mb-2">{item.title}</p>
                <h3 className="text-2xl font-display text-white mb-2 group-hover:translate-x-2 transition-transform duration-500">
                  {item.title}
                </h3>
                <p className="font-ui text-sm text-white/40 max-w-xs group-hover:text-white/60 transition-colors duration-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* CSS shimmer */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.04] to-white/0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Infinite Scroll Marquee ── */}
      <InfiniteMarquee />
    </section>
  );
}
