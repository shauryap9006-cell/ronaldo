"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const WORDS = "Some people call it arrogance. I call it self-belief.".split(" ");

export default function LegacyFooter() {
  return (
    <section className="relative w-full min-h-screen bg-[#050505] flex flex-col items-center justify-center overflow-hidden">
      {/* Breathing light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.03]" style={{
        background: "radial-gradient(circle, #C9A84C, transparent 70%)",
        animation: "pulse 8s ease-in-out infinite",
      }} />

      <div className="relative z-10 text-center px-6 max-w-3xl">
        {/* Quote */}
        <div className="mb-8">
          <span className="text-[#C9A84C] font-display text-3xl">&ldquo;</span>
        </div>

        <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light italic leading-snug text-white/85">
          {WORDS.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05, ease: EASE }}
              viewport={{ once: true }}
              className="inline-block mr-[0.3em]"
            >
              {word}
            </motion.span>
          ))}
        </h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="w-12 h-[1px] bg-[#C9A84C]/30 mx-auto mt-10 mb-6" />
          <p className="font-ui text-[10px] tracking-[0.3em] uppercase text-white/30">
            — Cristiano Ronaldo
          </p>
        </motion.div>
      </div>

      {/* Footer bar */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        viewport={{ once: true }}
        className="absolute bottom-0 left-0 right-0 border-t border-white/5 py-6 px-6"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] tracking-widest uppercase text-white/20">
          <p>A fan tribute. Not affiliated with CR7 or his clubs.</p>
          <p>&copy; 2025 CR7 Experience</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="hover:text-[#C9A84C] transition-colors cursor-pointer"
          >
            Back to Top ↑
          </button>
        </div>
      </motion.footer>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.03; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.06; transform: translate(-50%, -50%) scale(1.1); }
        }
      `}</style>
    </section>
  );
}
