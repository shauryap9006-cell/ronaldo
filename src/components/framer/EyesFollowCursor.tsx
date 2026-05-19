"use client";

import { useEffect, useState } from "react";

export function EyesFollowCursor() {
  const [point, setPoint] = useState({ x: 0, y: 0 });
  const viewportWidth = typeof window === "undefined" ? 1 : window.innerWidth || 1;
  const viewportHeight = typeof window === "undefined" ? 1 : window.innerHeight || 1;

  useEffect(() => {
    const update = (event: MouseEvent) => setPoint({ x: event.clientX, y: event.clientY });
    window.addEventListener("mousemove", update, { passive: true });
    return () => window.removeEventListener("mousemove", update);
  }, []);

  return (
    <div className="flex items-center gap-5" aria-label="Stylized eyes following the cursor">
      {[0, 1].map((eye) => {
        const offsetX = ((point.x / viewportWidth) - 0.5) * 18;
        const offsetY = ((point.y / viewportHeight) - 0.5) * 18;

        return (
          <div
            key={eye}
            className="relative flex h-16 w-24 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white/[0.03] shadow-[inset_0_0_22px_rgba(255,255,255,0.08)]"
          >
            <div className="absolute inset-x-2 top-4 h-px bg-white/25" />
            <div className="absolute inset-x-2 bottom-4 h-px bg-white/10" />
            <div
              className="relative h-8 w-8 rounded-full border border-[#E8001D]/20 bg-[#FAFAFA] transition-transform duration-75"
              style={{ transform: `translate(${offsetX}px, ${offsetY}px)` }}
            >
              <div className="absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E8001D]" />
              <div className="absolute left-2 top-2 h-1 w-1 rounded-full bg-white" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
