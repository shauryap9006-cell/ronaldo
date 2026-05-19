"use client";

import Image from "next/image";
import { useState } from "react";

interface LiquidImageProps {
  src: string;
  alt: string;
}

export function LiquidImage({ src, alt }: LiquidImageProps) {
  const [pos, setPos] = useState({ x: 50, y: 50, dx: 0, dy: 0 });

  return (
    <div
      className="group relative h-full min-h-[380px] overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-glow"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        const dx = (x - 50) / 50;
        const dy = (y - 50) / 50;
        setPos({ x, y, dx, dy });
      }}
      onMouseLeave={() => setPos({ x: 50, y: 50, dx: 0, dy: 0 })}
    >
      <div
        className="absolute inset-0 z-10 opacity-90 mix-blend-screen transition duration-200"
        style={{
          background: `radial-gradient(circle at ${pos.x}% ${pos.y}%, rgba(255,255,255,0.35), transparent 28%), radial-gradient(circle at ${100 - pos.x}% ${100 - pos.y}%, rgba(232,0,29,0.22), transparent 30%)`
        }}
      />
      <div
        className="absolute inset-0 z-10 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 30%), linear-gradient(315deg, rgba(201,168,76,0.08) 0%, transparent 35%)"
        }}
      />
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 55vw"
        className="object-cover object-top transition duration-300"
        style={{
          transform: `scale(1.06) translate(${pos.dx * -10}px, ${pos.dy * -10}px)`,
          filter: "contrast(1.06) saturate(0.92)"
        }}
      />
    </div>
  );
}
