"use client";

import Image from "next/image";
import { PropsWithChildren, ReactNode, useMemo, useState } from "react";

interface TrailItem {
  id: number;
  x: number;
  y: number;
  src: string;
}

interface ImagePathEffectProps extends PropsWithChildren {
  images: string[];
  children: ReactNode;
  tint?: string;
}

export function ImagePathEffect({ images, children, tint }: ImagePathEffectProps) {
  const [items, setItems] = useState<TrailItem[]>([]);
  const safeImages = useMemo(() => images.filter(Boolean), [images]);

  return (
    <div
      className="relative"
      onMouseMove={(event) => {
        if (!safeImages.length) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const next: TrailItem = {
          id: Date.now() + Math.random(),
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
          src: safeImages[items.length % safeImages.length]
        };

        setItems((current) => [...current.slice(-5), next]);
        window.setTimeout(() => {
          setItems((current) => current.filter((item) => item.id !== next.id));
        }, 600);
      }}
    >
      {children}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {items.map((item) => (
          <div
            key={item.id}
            className="absolute h-24 w-20 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/15 bg-black/10"
            style={{ left: item.x, top: item.y }}
          >
            <Image src={item.src} alt="" fill sizes="80px" className="object-cover" />
            {tint ? <div className="absolute inset-0" style={{ background: tint, mixBlendMode: "multiply" }} /> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
