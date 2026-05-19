"use client";

import Image from "next/image";
import { cn } from "@/utils/cn";

interface Magazine3DProps {
  covers: string[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function Magazine3D({ covers, activeIndex, onSelect }: Magazine3DProps) {
  return (
    <div className="relative mx-auto h-[420px] w-full max-w-6xl [perspective:1600px]">
      {covers.map((cover, index) => {
        const offset = index - activeIndex;
        return (
          <button
            key={cover}
            type="button"
            onClick={() => onSelect(index)}
            className={cn(
              "absolute left-1/2 top-1/2 h-[320px] w-[220px] origin-bottom -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[22px] border border-white/10 bg-[#151515] shadow-[0_25px_60px_rgba(0,0,0,0.45)] transition-all duration-500",
              "focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
            )}
            style={{
              transform: `translate(-50%, -50%) rotateY(${offset * 18}deg) translateX(${offset * 92}px) translateZ(${Math.max(0, 120 - Math.abs(offset) * 40)}px) rotateZ(${offset * 1.5}deg)`,
              opacity: Math.abs(offset) > 3 ? 0 : 1,
              zIndex: covers.length - Math.abs(offset)
            }}
            aria-label={`Open magazine ${index + 1}`}
          >
            <Image src={cover} alt={`Magazine cover ${index + 1}`} fill sizes="220px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
          </button>
        );
      })}
    </div>
  );
}
