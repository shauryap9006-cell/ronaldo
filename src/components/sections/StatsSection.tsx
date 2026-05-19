"use client";

import { motion } from "framer-motion";

const STATS = [
  { label: "Career Goals",        value: "971+", sub: "All-time men's scoring record"         },
  { label: "Career Trophies",     value: "37",   sub: "Club & international combined"         },
  { label: "Ballons d'Or",        value: "5",    sub: "2008 · 2013 · 2014 · 2016 · 2017"     },
  { label: "UCL Titles",          value: "5",    sub: "Man Utd 2008 · Real Madrid ×4"         },
  { label: "International Goals", value: "143",  sub: "World record — Portugal national team" },
  { label: "Career Appearances",  value: "1,296+",sub: "Senior club & country · 2002–present" },
];

export default function StatsSection() {
  return (
    <section className="relative w-full bg-[#060606] py-28 overflow-hidden">
      {/* Gold accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-[#C9A84C]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="font-body text-[10px] tracking-[0.5em] uppercase text-[#C9A84C] mb-4">
            By the Numbers
          </p>
          <h2 className="font-serif text-5xl md:text-7xl text-white/90 font-light italic tracking-tight">
            The Records
          </h2>
          <p className="font-ui mt-4 text-sm text-white/30 max-w-md mx-auto leading-relaxed">
            Numbers that no other footballer in history has reached — and CR7 keeps adding to them.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/[0.04] border border-white/[0.04] rounded-2xl overflow-hidden">
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              viewport={{ once: true }}
              className="bg-[#060606] p-8 md:p-10 flex flex-col gap-2 group hover:bg-[#0d0d0d] transition-colors duration-500"
            >
              <span className="font-display text-4xl md:text-6xl text-white group-hover:text-[#C9A84C] transition-colors duration-500 leading-none">
                {stat.value}
              </span>
              <span className="font-ui text-[11px] tracking-[0.25em] uppercase text-white/60 font-medium mt-1">
                {stat.label}
              </span>
              <span className="font-body text-[10px] text-white/25 leading-relaxed">
                {stat.sub}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
