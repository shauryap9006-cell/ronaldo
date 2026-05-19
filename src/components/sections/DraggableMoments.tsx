"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { useRef, useEffect } from "react";

const MOMENTS = [
  { year: "2002", title: "PROFESSIONAL DEBUT", club: "Sporting CP", img: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-sporting/cr7-sporting-2001-debut.jpg` },
  { year: "2003", title: "ARRIVING AT UNITED", club: "Manchester United", img: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2003-first-game.jpg` },
  { year: "2004", title: "FIRST INTERNATIONAL GOAL", club: "Portugal", img: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-euros2016-trophy.jpg` },
  { year: "2008", title: "FIRST BALLON D'OR", club: "Manchester United", img: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2008-ballon.jpg` },
  { year: "2009", title: "WORLD RECORD TRANSFER", club: "Real Madrid", img: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2009-unveil.jpg` },
  { year: "2014", title: "LA DECIMA", club: "Real Madrid", img: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2014-ucl-decima.jpg` },
];

export default function DraggableMoments() {
  const targetRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // We use scrollYProgress to drive the animation, but we'll also handle wheel events
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 28,
    restDelta: 0.001
  });

  const x = useTransform(smoothProgress, [0, 1], ["0%", "-85%"]);

  // Intersection Observer to detect when we are in view to potentially lock scroll?
  // Actually, standard sticky scroll is better for mobile/touch. 
  // Let's just make the section MUCH TALLER so the vertical movement is negligible per "moment".

  return (
    <section ref={targetRef} className="relative h-[400vh] bg-[#050505]">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="absolute top-20 left-20 z-10">
          <p className="text-[10px] tracking-[0.5em] uppercase text-[#C9A84C] mb-2">The Journey</p>
          <h2 className="font-display text-6xl md:text-8xl text-white opacity-10">MOMENTS</h2>
        </div>

        <motion.div style={{ x }} className="flex gap-10 px-20 relative z-20">
          {MOMENTS.map((m, i) => (
            <div key={i} className="relative shrink-0 w-[80vw] md:w-[35vw] aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-3xl border border-white/5 bg-zinc-900 group">
              <img
                src={m.img}
                alt={m.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <span className="font-display text-6xl md:text-8xl text-white/10 absolute top-10 right-10 group-hover:text-[#C9A84C]/20 transition-colors">
                  {m.year}
                </span>
                <p className="text-xs tracking-[0.3em] uppercase text-[#C9A84C] mb-2">{m.club}</p>
                <h3 className="font-display text-4xl text-white leading-none group-hover:translate-x-4 transition-transform duration-500">
                  {m.title}
                </h3>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll Progress Bar */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
           <motion.div 
             className="h-full bg-[#C9A84C]"
             style={{ scaleX: smoothProgress, originX: 0 }}
           />
        </div>

        {/* Dynamic Background Shadow to hide vertical edge */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black via-transparent to-black opacity-40" />
      </div>
    </section>
  );
}
