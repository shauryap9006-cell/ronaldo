"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface CircleGalleryFXProps {
  images: string[];
  className?: string;
}

export default function CircleGalleryFX({ images, className = "" }: CircleGalleryFXProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100 });

  // Rotate the entire circle based on scroll
  const rotation = useTransform(smoothProgress, [0, 1], [0, 360]);

  return (
    <div ref={containerRef} className={`relative flex items-center justify-center overflow-hidden ${className}`}>
      <motion.div
        style={{ rotate: rotation }}
        className="relative w-[600px] h-[600px] md:w-[800px] md:h-[800px] rounded-full border border-white/10 flex items-center justify-center"
      >
        {images.map((img, index) => {
          const angle = (index / images.length) * 360;
          const radius = 350; // Distance from center

          return (
            <motion.div
              key={index}
              className="absolute w-40 h-56 md:w-56 md:h-80 rounded-2xl overflow-hidden cursor-pointer shadow-2xl border border-white/20 origin-center"
              style={{
                rotate: angle,
                y: -radius,
              }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              animate={{
                scale: hoveredIndex === index ? 1.1 : hoveredIndex !== null ? 0.9 : 1,
                opacity: hoveredIndex !== null && hoveredIndex !== index ? 0.5 : 1,
                zIndex: hoveredIndex === index ? 10 : 1,
              }}
              transition={{ duration: 0.4 }}
            >
              <img src={img} alt={`Gallery ${index}`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
            </motion.div>
          );
        })}
      </motion.div>

      {/* Center content */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-64 h-64 bg-black/80 backdrop-blur-xl rounded-full border border-white/20 flex flex-col items-center justify-center shadow-[0_0_100px_rgba(201,168,76,0.3)]">
          <p className="text-[#C9A84C] text-sm tracking-widest font-bold uppercase">Portugal</p>
          <h3 className="text-4xl font-display font-black text-white mt-2">CAPTAIN</h3>
        </div>
      </div>
    </div>
  );
}
