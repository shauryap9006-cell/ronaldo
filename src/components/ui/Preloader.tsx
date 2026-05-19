"use client";

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Preloader — Optimised
 * - Removed orbiting image cards (heavy AnimatePresence + 6 motion.divs rotating)
 * - Replaced with a clean CSS-animated ring + counter
 * - Ball expansion transition retained
 * - Total active Framer animations during load: 2 (counter text, ball)
 * - Was: 15+ (6 orbit cards × entry/exit + counter + ball + shadow)
 */

export const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'expanding'>('loading');

  useEffect(() => {
    let isMounted = true;
    let animationFrameId: number;
    let currentProgress = 0;
    let targetProgress = 0;

    // Find all images that are NOT lazy-loaded (i.e. priority images in viewport)
    const images = Array.from(document.images).filter(img => img.loading !== 'lazy');
    const totalImages = images.length;
    let loadedImages = 0;

    const checkComplete = () => {
      if (loadedImages >= totalImages) {
        targetProgress = 100;
      } else {
        targetProgress = totalImages > 0 ? (loadedImages / totalImages) * 100 : 100;
      }
    };

    if (totalImages > 0) {
      images.forEach((img) => {
        if (img.complete) {
          loadedImages++;
        } else {
          const increment = () => {
            loadedImages++;
            checkComplete();
            img.removeEventListener('load', increment);
            img.removeEventListener('error', increment);
          };
          img.addEventListener('load', increment);
          img.addEventListener('error', increment);
        }
      });
      checkComplete();
    } else {
      targetProgress = 100;
    }

    // Safety fallback to prevent infinite loading if an image hangs
    const fallbackTimeout = setTimeout(() => {
      targetProgress = 100;
    }, 4000);

    const updateProgress = () => {
      if (!isMounted) return;

      // Fake progress so the loader never stalls completely (~6% per second)
      targetProgress = Math.max(targetProgress, currentProgress + 0.1);
      
      currentProgress += (targetProgress - currentProgress) * 0.1;

      if (currentProgress > 99.9 && targetProgress >= 100) {
        currentProgress = 100;
        setProgress(100);

        setTimeout(() => {
          if (isMounted) {
            setPhase('expanding');
            setTimeout(onComplete, 800);
          }
        }, 150);
        return; 
      }

      setProgress(currentProgress);
      animationFrameId = requestAnimationFrame(updateProgress);
    };

    // Fix 6 — prewarm TrophyRoom shaders while the preloader plays.
    // WebGL shader compilation happens on first mount; doing it here means
    // scroll-time entry into the Trophy section is instant (no 200–400ms freeze).
    import('@/components/sections/TrophyRoom').catch(() => {
      // Non-fatal — component loads normally on scroll if this fails
    });

    animationFrameId = requestAnimationFrame(updateProgress);

    return () => {
      isMounted = false;
      clearTimeout(fallbackTimeout);
      cancelAnimationFrame(animationFrameId);
    };
  }, [onComplete]);

  const displayPercent = Math.floor(progress);
  // SVG ring
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDash = circumference - (progress / 100) * circumference;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-zinc-950 overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
    >
      {/* Ambient glow — pure CSS, no JS */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)",
        }}
      />

      <AnimatePresence>
        {phase === 'loading' && (
          <motion.div
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="relative flex flex-col items-center gap-10"
          >
            {/* SVG ring progress */}
            <div className="relative flex items-center justify-center">
              <svg width="140" height="140" className="-rotate-90">
                {/* Track */}
                <circle
                  cx="70" cy="70" r={radius}
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1.5"
                  fill="none"
                />
                {/* Progress */}
                <circle
                  cx="70" cy="70" r={radius}
                  stroke="#C9A84C"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDash}
                  style={{ transition: "stroke-dashoffset 0.05s linear" }}
                />
              </svg>

              {/* Centre: bouncing ball */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="w-10 h-10 bg-[#C9A84C] rounded-full shadow-[0_0_20px_rgba(201,168,76,0.4)]"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, ease: ["easeOut", "easeIn"] as any }}
                />
              </div>
            </div>

            {/* Counter */}
            <div className="flex flex-col items-center gap-2">
              <p className="text-zinc-500 text-[9px] tracking-[0.5em] uppercase font-semibold">
                Loading Legacy
              </p>
              <p className="text-zinc-100 text-5xl font-light tracking-widest tabular-nums">
                {String(displayPercent).padStart(3, '0')}%
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ball expand — covers screen on complete */}
      <motion.div
        className="absolute w-10 h-10 bg-[#C9A84C] rounded-full pointer-events-none"
        animate={phase === 'expanding' ? { scale: 250, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={phase === 'expanding' ? { duration: 0.85, ease: [0.76, 0, 0.24, 1] } : { duration: 0 }}
      />
    </motion.div>
  );
};
