"use client";

import { useRef, useState, memo } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PORTUGAL_MOMENTS = [
  {
    src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-euros2016-trophy.jpg`,
    year: "2016",
    label: "EURO CHAMPION",
    desc: "Led Portugal to their first-ever European Championship glory in Paris.",
  },
  {
    src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-captain-armband.jpg`,
    year: "2007",
    label: "CAPTAIN",
    desc: "Appointed captain of the national team. A responsibility worn with pride.",
  },
  {
    src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-record-cap.jpg`,
    year: "2026",
    label: "RECORD CAPS",
    desc: "226 international appearances — the all-time world record for any male footballer.",
  },
  {
    src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-world-record-goal.jpg`,
    year: "2023",
    label: "RECORD GOALS",
    desc: "143 international goals — the all-time world record for male football, surpassing Ali Daei's 109.",
  },
  {
    src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-youthful.jpg`,
    year: "2003",
    label: "THE BEGINNING",
    desc: "A teenage prodigy steps onto the world stage in his red and green.",
  },
  {
    src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-euros2016-trophy.jpg`,
    year: "2025",
    label: "NATIONS LEAGUE",
    desc: "Portugal's third international major title — Nations League 2024/25 champions. CR7 scores 5 goals in the tournament.",
  },
  {
    src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-youthful.jpg`,
    year: "2004",
    label: "EURO 2004",
    desc: "The heartbreak that fueled the fire for a generation.",
  },
  {
    src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-captain-armband.jpg`,
    year: "2012",
    label: "EURO SEMIS",
    desc: "Dragging Portugal to the semi-finals with dominant performances.",
  },
  {
    src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-world-record-goal.jpg`,
    year: "2018",
    label: "WORLD CUP HATTRICK",
    desc: "The iconic free-kick against Spain that stunned the world.",
  },
  {
    src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-record-cap.jpg`,
    year: "2024",
    label: "SIXTH EURO",
    desc: "Making history as the first player to feature in six European Championships.",
  }
];

const STATS = [
  { number: "226", label: "Caps" },
  { number: "143", label: "Goals" },
  { number: "3",   label: "Titles" },
  { number: "#1",  label: "All-Time" },
];

/* ─── Moment Card ──────────────────────────────────────── */
const MomentCard = memo(function MomentCard({
  moment, index, isActive, onClick,
}: {
  moment: typeof PORTUGAL_MOMENTS[number];
  index: number;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <motion.div
      onClick={onClick}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: EASE }}
      viewport={{ once: true, amount: 0.1 }}
      animate={{ scale: isActive ? 1.05 : 1, zIndex: isActive ? 10 : 1 }}
      className="relative cursor-pointer rounded-xl overflow-hidden border border-white/5 bg-zinc-900/50 group flex-shrink-0 aspect-[3/4]"
    >
      <Image
        src={moment.src}
        alt={moment.label}
        fill
        className="object-cover transition-transform duration-1000 group-hover:scale-110"
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        loading="lazy"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

      {/* Year badge */}
      <div className="absolute top-3 left-3">
        <span className="text-[9px] tracking-[0.4em] uppercase text-[#FFCC00] font-black drop-shadow-md">{moment.year}</span>
      </div>

      {/* Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
        <p className="font-display text-lg text-white leading-tight">{moment.label}</p>
        <p className="text-[10px] text-white/50 mt-1.5 leading-relaxed line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          {moment.desc}
        </p>
      </div>

      {/* Active indicator */}
      <motion.div
        className="absolute inset-0 ring-1 ring-[#FFCC00]/40 rounded-xl pointer-events-none"
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
});

/* ─── Scroll-driven flag strip ─────────────────────────── */
function FlagStrip({ progress }: { progress: any }) {
  const x = useTransform(progress, [0, 1], ["0%", "-40%"]);
  return (
    <motion.div
      style={{ x }}
      className="absolute inset-0 flex pointer-events-none will-change-transform"
      aria-hidden="true"
    >
      <div className="w-[40%] h-full bg-gradient-to-b from-[#006600]/10 to-transparent" />
      <div className="w-[20%] h-full bg-gradient-to-b from-[#CC0000]/10 to-transparent" />
    </motion.div>
  );
}

export default function PortugalSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 30 });

  const headlineY = useTransform(smoothProgress, [0, 1], [60, -60]);
  const headlineOpacity = useTransform(smoothProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#050505] py-24 md:py-32"
    >
      {/* Ambient background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 5%, rgba(0,102,0,0.15) 0%, transparent 80%), radial-gradient(ellipse 50% 50% at 95%, rgba(204,0,0,0.1) 0%, transparent 80%)",
        }}
      />

      <FlagStrip progress={smoothProgress} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">

        {/* Header */}
        <motion.div
          style={{ y: headlineY, opacity: headlineOpacity }}
          className="mb-20 md:mb-28 text-center"
        >
          <p className="mb-4 font-ui text-[10px] uppercase tracking-[0.6em] text-[#FFCC00] font-semibold">
            The Nation&apos;s Soul
          </p>
          <h2 className="font-display text-[clamp(3.5rem,14vw,10rem)] leading-none text-white tracking-tighter">
            PORTUGAL
          </h2>
          <div className="mt-4 flex items-center justify-center gap-4 text-white/30 text-[9px] uppercase tracking-[0.4em] font-body">
            <span>2003</span>
            <div className="w-8 h-[1px] bg-white/10" />
            <span className="text-[#FFCC00]">226 Caps · 143 Goals</span>
            <div className="w-8 h-[1px] bg-white/10" />
            <span>Present</span>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE }}
          viewport={{ once: true }}
          className="mb-24 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 flex flex-col items-center group hover:bg-white/[0.04] transition-colors">
              <span className="font-display text-4xl md:text-6xl text-[#FFCC00] transition-transform duration-500 group-hover:scale-110 leading-none">
                {stat.number}
              </span>
              <span className="font-ui text-[8px] uppercase tracking-[0.4em] text-white/40 mt-3 font-semibold">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Moments Grid */}
        <div className="mb-24">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center text-[9px] uppercase tracking-[0.5em] text-white/20 mb-10"
          >
            A Journey in Frames
          </motion.p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {PORTUGAL_MOMENTS.map((moment, i) => (
              <MomentCard
                key={i}
                moment={moment}
                index={i}
                isActive={activeIndex === i}
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
              />
            ))}
          </div>

          <motion.div
            animate={{
              height: activeIndex !== null ? "auto" : 0,
              opacity: activeIndex !== null ? 1 : 0,
            }}
            transition={{ duration: 0.6, ease: EASE }}
            className="overflow-hidden"
          >
            {activeIndex !== null && (
              <div className="mt-8 p-8 rounded-3xl border border-white/10 bg-[#0a0a0a]/90 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#FFCC00]/40 to-transparent" />
                <p className="text-[10px] tracking-[0.6em] uppercase text-[#FFCC00] mb-3 font-bold">
                  {PORTUGAL_MOMENTS[activeIndex].year}
                </p>
                <h3 className="font-display text-4xl md:text-6xl text-white mb-4 uppercase tracking-tight">
                  {PORTUGAL_MOMENTS[activeIndex].label}
                </h3>
                <p className="text-sm md:text-lg text-white/60 max-w-2xl mx-auto leading-relaxed font-light">
                  {PORTUGAL_MOMENTS[activeIndex].desc}
                </p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="mb-32 relative px-4">
           <div className="h-[1px] w-full bg-white/5" />
           <div className="flex justify-between mt-6">
            {["2003", "2010", "2016", "2020", "2024"].map((year) => (
              <span key={year} className="text-[9px] text-white/20 tracking-[0.3em] font-bold">{year}</span>
            ))}
           </div>
        </div>

        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: EASE }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl text-center pb-12"
        >
          <p className="font-serif text-3xl md:text-5xl italic font-light text-white/80 leading-snug">
            &ldquo;This one is for the people of Portugal. For every Portuguese person around the world.&rdquo;
          </p>
          <footer className="mt-8 font-ui text-[10px] uppercase tracking-[0.6em] text-[#FFCC00]/50 font-semibold">
            — Cristiano Ronaldo, after Euro 2016
          </footer>
        </motion.blockquote>
      </div>
    </section>
  );
}