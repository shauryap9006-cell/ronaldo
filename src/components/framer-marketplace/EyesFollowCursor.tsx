"use client";

import { useRef, useEffect, memo } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

/**
 * SingleEye — memoized eye component using useMotionValue (no state re-renders)
 */
const SingleEye = memo(function SingleEye({ mouseX, mouseY }: { mouseX: React.RefObject<number>; mouseY: React.RefObject<number> }) {
  const eyeRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 150, damping: 15 });
  const springY = useSpring(my, { stiffness: 150, damping: 15 });

  useEffect(() => {
    let rafId: number;
    function update() {
      if (eyeRef.current) {
        const rect = eyeRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const angle = Math.atan2((mouseY.current ?? 0) - centerY, (mouseX.current ?? 0) - centerX);
        const distance = Math.min(rect.width / 4, Math.hypot((mouseX.current ?? 0) - centerX, (mouseY.current ?? 0) - centerY) / 10);
        mx.set(Math.cos(angle) * distance);
        my.set(Math.sin(angle) * distance);
      }
      rafId = requestAnimationFrame(update);
    }
    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, [mx, my, mouseX, mouseY]);

  return (
    <div ref={eyeRef} className="relative w-20 h-20 bg-white rounded-full border-4 border-black flex items-center justify-center overflow-hidden">
      <motion.div style={{ x: springX, y: springY }} className="w-8 h-8 bg-black rounded-full" />
    </div>
  );
});

export default function EyesFollowCursor() {
  // Store mouse position in refs — no state, no re-renders
  const mouseX = useRef<number>(0);
  const mouseY = useRef<number>(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="flex gap-4 p-8 bg-gray-100 rounded-2xl">
      <SingleEye mouseX={mouseX} mouseY={mouseY} />
      <SingleEye mouseX={mouseX} mouseY={mouseY} />
    </div>
  );
}
