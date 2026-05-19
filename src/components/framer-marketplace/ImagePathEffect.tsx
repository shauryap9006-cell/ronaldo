"use client";

import { useRef, useCallback, useEffect, ReactNode } from "react";

interface ImagePathEffectProps {
  images: string[];
  className?: string;
  children?: ReactNode;
}

/**
 * Optimized ImagePathEffect — uses direct DOM manipulation instead of
 * React state + AnimatePresence to avoid triggering re-renders on mousemove.
 * Images fade in/out via CSS transitions only (GPU-composited).
 */
export default function ImagePathEffect({ images, className = "", children }: ImagePathEffectProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastPos = useRef({ x: 0, y: 0 });
  const count = useRef(0);
  const poolRef = useRef<HTMLDivElement[]>([]);
  const poolIndex = useRef(0);

  // Pre-create a pool of DOM elements on mount (no React state changes)
  useEffect(() => {
    if (!containerRef.current || !images || images.length === 0) return;
    const container = containerRef.current;

    // Create a pool of 5 reusable card elements
    const pool: HTMLDivElement[] = [];
    for (let i = 0; i < 5; i++) {
      const card = document.createElement("div");
      card.style.cssText = `
        position: absolute;
        width: 150px;
        height: 200px;
        pointer-events: none;
        z-index: 5;
        border-radius: 8px;
        overflow: hidden;
        border: 1px solid rgba(255,255,255,0.1);
        background: #1a1a1a;
        opacity: 0;
        transform: scale(0.8) rotate(0deg);
        transition: opacity 0.3s ease-out, transform 0.3s ease-out;
        will-change: opacity, transform;
      `;
      const img = document.createElement("img");
      img.style.cssText = "width:100%;height:100%;object-fit:cover;opacity:0.8;";
      img.alt = "trail";
      img.loading = "lazy";
      card.appendChild(img);
      container.appendChild(card);
      pool.push(card);
    }
    poolRef.current = pool;

    return () => {
      pool.forEach((card) => card.remove());
    };
  }, [images]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!images || images.length === 0 || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const dist = Math.hypot(x - lastPos.current.x, y - lastPos.current.y);

    if (dist > 120) {
      const pool = poolRef.current;
      if (pool.length === 0) return;

      const idx = poolIndex.current % pool.length;
      const card = pool[idx];
      const img = card.querySelector("img") as HTMLImageElement;

      // Set image and position
      const imageIdx = count.current % images.length;
      img.src = images[imageIdx];
      card.style.left = `${x - 75}px`;
      card.style.top = `${y - 100}px`;

      // Random rotation for organic feel
      const rotation = Math.random() * 10 - 5;

      // Force reflow to restart transition
      card.style.transition = "none";
      card.style.opacity = "0";
      card.style.transform = `scale(0.8) rotate(${rotation}deg)`;
      card.offsetHeight; // trigger reflow
      card.style.transition = "opacity 0.3s ease-out, transform 0.3s ease-out";
      card.style.opacity = "1";
      card.style.transform = `scale(1) rotate(${rotation}deg)`;

      // Fade out after delay
      setTimeout(() => {
        card.style.opacity = "0";
        card.style.transform = `scale(0.5) rotate(${rotation}deg)`;
      }, 600);

      lastPos.current = { x, y };
      count.current++;
      poolIndex.current++;
    }
  }, [images]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden cursor-crosshair ${className}`}
    >
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
}
