"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

interface WebPreloaderProps {
  images: string[];
  onComplete: () => void;
}

export function WebPreloader({ images, onComplete }: WebPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const uniqueImages = useMemo(() => Array.from(new Set(images)).filter(Boolean), [images]);

  useEffect(() => {
    let mounted = true;
    let loaded = 0;
    const startedAt = performance.now();

    document.body.style.overflow = "hidden";

    const finalize = () => {
      if (!mounted) return;
      const elapsed = performance.now() - startedAt;
      const wait = Math.max(0, 1400 - elapsed);
      window.setTimeout(() => {
        if (!mounted) return;
        setDone(true);
        document.body.style.overflow = "auto";
        window.setTimeout(onComplete, 750);
      }, wait);
    };

    if (uniqueImages.length === 0) {
      finalize();
      return () => {
        mounted = false;
        document.body.style.overflow = "auto";
      };
    }

    uniqueImages.forEach((src) => {
      const img = new window.Image();
      const markLoaded = () => {
        loaded += 1;
        if (!mounted) return;
        setProgress(Math.round((loaded / uniqueImages.length) * 100));
        if (loaded === uniqueImages.length) {
          finalize();
        }
      };

      img.onload = markLoaded;
      img.onerror = markLoaded;
      img.src = src;
    });

    return () => {
      mounted = false;
      document.body.style.overflow = "auto";
    };
  }, [onComplete, uniqueImages]);

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden bg-[#050505]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative flex flex-col items-center gap-8">
            <motion.div
              className="relative h-32 w-24"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <svg viewBox="0 0 120 160" className="h-full w-full" fill="none" aria-hidden="true">
                <motion.path
                  d="M55 10c10 0 17 6 19 16 2 10 5 18 9 24 4 7 11 16 22 29 6 7 9 12 9 16 0 3-1 6-4 8-3 2-7 3-12 2l-11-2 5 18c1 4 1 8-2 12-3 4-7 6-12 6H43c-5 0-9-2-12-6-3-4-4-8-2-12l5-18-11 2c-5 1-9 0-12-2-3-2-4-5-4-8 0-4 3-9 9-16 11-13 18-22 22-29 4-6 7-14 9-24C38 16 45 10 55 10Z"
                  stroke="#C9A84C"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                />
              </svg>
            </motion.div>
            <motion.div
              className="font-display text-6xl tracking-[0.3em] text-white md:text-7xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              CR7
            </motion.div>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-px bg-white/10">
            <motion.div
              className="h-full bg-[#C9A84C]"
              animate={{ width: `${progress}%` }}
              transition={{ ease: "easeOut", duration: 0.25 }}
            />
          </div>
        </motion.div>
      ) : (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[59] grid grid-cols-2"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          {[0, 1].map((panel) => (
            <motion.div
              key={panel}
              className="bg-black"
              initial={{ x: 0 }}
              animate={{ x: panel === 0 ? "-100%" : "100%" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
