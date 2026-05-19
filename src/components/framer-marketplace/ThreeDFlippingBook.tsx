"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface ThreeDFlippingBookProps {
  title?: string;
  subtitle?: string;
  coverImage?: string;
  innerImages?: string[];
  className?: string;
}

export default function ThreeDFlippingBook({
  title = "THE GOAT",
  subtitle = "Limited Edition",
  coverImage,
  innerImages = [],
  className = "",
}: ThreeDFlippingBookProps) {
  const [currentPage, setCurrentPage] = useState(-1); // -1 is closed (cover), 0+ are pages

  const numLeaves = Math.ceil(innerImages.length / 2);

  const handleFlip = () => {
    if (currentPage >= numLeaves - 1) {
      setCurrentPage(-1); // Reset to cover
    } else {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className={`flex flex-col items-center justify-center p-8 lg:p-20 perspective-1000 ${className}`}>
      <div 
        className="relative w-[300px] h-[420px] cursor-pointer transform-style-3d group shadow-2xl"
        onClick={handleFlip}
      >
        {/* Pages (Leaves) */}
        {Array.from({ length: Math.ceil(innerImages.length / 2) }).map((_, leafIndex) => {
          const isFlipped = currentPage >= leafIndex;
          const frontImg = innerImages[leafIndex * 2];
          const backImg = innerImages[leafIndex * 2 + 1];
          
          return (
            <motion.div
              key={leafIndex}
              className="absolute inset-0 origin-left transform-style-3d rounded-r-md"
              animate={{
                rotateY: isFlipped ? -170 + leafIndex * 1.5 : 0,
                x: isFlipped ? -10 : 0,
              }}
              transition={{
                duration: 0.9,
                ease: [0.645, 0.045, 0.355, 1],
              }}
              style={{
                zIndex: isFlipped ? leafIndex : 10 - leafIndex,
              }}
            >
              {/* Front Face of Page */}
              <div className="absolute inset-0 bg-[#FAFAFA] backface-hidden border-l border-black/5 rounded-r-md shadow-sm overflow-hidden flex flex-col items-center justify-center">
                <img 
                  src={frontImg} 
                  alt={`Page ${leafIndex * 2 + 1}`} 
                  className="w-full h-2/3 object-cover opacity-90 p-4"
                />
                <div className="p-6 text-center">
                  <p className="text-[10px] font-display tracking-[0.2em] text-black/60 uppercase mb-1">Chapter {leafIndex + 1}</p>
                  <div className="w-8 h-[1px] bg-black/10 mx-auto mb-2" />
                  <p className="text-[9px] font-body tracking-wider text-black/40 leading-relaxed">
                    Reliving the legendary moments of the GOAT.
                  </p>
                </div>
                <p className="absolute bottom-4 right-6 text-[9px] font-display tracking-[0.3em] text-black/20">
                  {String(leafIndex * 2 + 1).padStart(2, '0')}
                </p>
              </div>

              {/* Back Face of Page (Visible when flipped to the left) */}
              <div 
                className="absolute inset-0 bg-[#F5F5F5] backface-hidden border-r border-black/5 rounded-l-md shadow-sm overflow-hidden flex flex-col items-center justify-center"
                style={{ transform: "rotateY(180deg)" }}
              >
                <div className="p-6 text-center mb-4">
                  <p className="text-[10px] font-display tracking-[0.2em] text-black/60 uppercase mb-1">Chapter {leafIndex + 1} (Cont.)</p>
                  <div className="w-8 h-[1px] bg-black/10 mx-auto mb-2" />
                  <p className="text-[9px] font-body tracking-wider text-black/40 leading-relaxed">
                    The legacy continues.
                  </p>
                </div>
                {backImg && (
                  <img 
                    src={backImg} 
                    alt={`Page ${leafIndex * 2 + 2}`} 
                    className="w-[80%] h-1/2 object-cover opacity-90 p-2 border border-black/10"
                  />
                )}
                <p className="absolute bottom-4 left-6 text-[9px] font-display tracking-[0.3em] text-black/20">
                  {String(leafIndex * 2 + 2).padStart(2, '0')}
                </p>
              </div>
            </motion.div>
          );
        })}

        {/* Front Cover Leaf */}
        <motion.div
          className="absolute inset-0 origin-left border-l-[12px] border-black transform-style-3d rounded-r-xl"
          animate={{
            rotateY: currentPage >= 0 ? -180 : 0,
          }}
          transition={{
            duration: 1,
            ease: [0.645, 0.045, 0.355, 1],
          }}
          style={{
            zIndex: currentPage >= 0 ? -1 : 20,
          }}
        >
          {/* Cover Front Face */}
          <div className="absolute inset-0 bg-[#0A0A0A] backface-hidden rounded-r-xl shadow-2xl flex flex-col items-center justify-center text-white overflow-hidden">
            {coverImage ? (
              <img src={coverImage} alt="Cover" className="absolute inset-0 w-full h-full object-cover opacity-60" />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="relative z-10 p-8 text-center mt-auto w-full">
              <h2 className="text-4xl font-display font-bold mb-3 tracking-wider text-[#D4AF37]">{title}</h2>
              <div className="w-16 h-[1px] bg-white/30 mx-auto" />
              <p className="mt-4 text-[10px] tracking-[0.3em] uppercase opacity-70">{subtitle}</p>
            </div>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 transition-opacity duration-700 pointer-events-none" />
          </div>

          {/* Cover Back Face (Inside Cover) */}
          <div 
            className="absolute inset-0 bg-[#111] backface-hidden rounded-l-xl shadow-inner flex flex-col items-center justify-center text-white overflow-hidden"
            style={{ transform: "rotateY(180deg)" }}
          >
            <div className="opacity-20 flex flex-col items-center">
              <div className="w-16 h-16 border border-white/20 rounded-full flex items-center justify-center mb-4">
                <span className="font-display text-xl text-[#D4AF37]">CR7</span>
              </div>
              <p className="text-[8px] tracking-[0.4em] uppercase text-white/50">Property of the GOAT</p>
            </div>
          </div>
        </motion.div>

        {/* Back Cover (Static, always on the right bottom) */}
        <div className="absolute inset-0 bg-[#111] rounded-r-xl border-l-[12px] border-black" style={{ zIndex: -10 }} />
      </div>

      <div className="mt-12 text-center">
        <p className="text-[10px] tracking-[0.5em] uppercase text-white/30">
          {currentPage === -1 ? "Click to Open" : `Page ${currentPage + 1} of ${Math.ceil(innerImages.length / 2)}`}
        </p>
      </div>

      <style jsx global>{`
        .perspective-1000 { perspective: 1500px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
      `}</style>
    </div>
  );
}
