"use client";

import { motion } from "framer-motion";

export function ScrollCue() {
  return (
    <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-white/45">
      <span>Scroll</span>
      <div className="relative h-10 w-6 rounded-full border border-white/20">
        <motion.span
          className="absolute left-1/2 top-2 h-2 w-2 -translate-x-1/2 rounded-full bg-white/70"
          animate={{ y: [0, 12, 0], opacity: [0.8, 0.2, 0.8] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
