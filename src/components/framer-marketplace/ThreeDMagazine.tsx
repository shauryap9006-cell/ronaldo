"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface ThreeDMagazineProps {
  image: string;
  title: string;
  subtitle: string;
  className?: string;
}

export default function ThreeDMagazine({ image, title, subtitle, className = "" }: ThreeDMagazineProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className={`flex items-center justify-center p-8 perspective-1000 ${className}`}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateY,
          rotateX,
          transformStyle: "preserve-3d",
        }}
        className="relative h-[450px] w-[320px] rounded-xl shadow-2xl transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)] bg-white border border-black/5"
      >
        <div
          style={{
            transform: "translateZ(40px)",
            transformStyle: "preserve-3d",
          }}
          className="absolute inset-2 grid place-content-center rounded-lg shadow-inner overflow-hidden"
        >
          <img 
            src={image} 
            alt={title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div 
            style={{ transform: "translateZ(30px)" }}
            className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded border border-black/10 shadow-xl"
          >
            <h3 className="text-lg font-display font-bold text-black uppercase tracking-wider">{title}</h3>
            <p className="text-[10px] uppercase tracking-widest text-black/50 mt-1">{subtitle}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
