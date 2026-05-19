"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "@/components/depth-gallery/css/canvas.css";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * TrophyRoom — CSS sticky-pinned codrops depth gallery.
 *
 * Strategy: CSS position:sticky on the inner section inside a 400vh outer
 * container gives us scroll-pinning without GSAP's pin:true (which mutates
 * the DOM and crashes React's reconciler with insertBefore errors).
 *
 * Scroll progress (0→1) is driven by a rAF loop that reads the outer
 * container's getBoundingClientRect().top relative to the viewport.
 */
export default function TrophyRoom() {
  const outerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !sectionRef.current || !outerRef.current) return;

    let destroyed = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let engine: any = null;

    // Cache layout values — computed once, not every frame
    let cachedOuterTop = 0;
    let cachedScrollH = 0;

    const updateCachedLayout = () => {
      if (!outerRef.current) return;
      cachedOuterTop = outerRef.current.offsetTop;
      cachedScrollH = outerRef.current.offsetHeight - window.innerHeight;
    };

    // Scroll handler — reads only scrollY (no layout calculation at all)
    const onScroll = () => {
      if (!engine || cachedScrollH <= 0) return;
      const progress = Math.min(1, Math.max(0,
        (window.scrollY - cachedOuterTop) / cachedScrollH
      ));
      engine.scroll.setProgress(progress);
    };

    const onResize = () => { updateCachedLayout(); onScroll(); };

    // Only attach scroll listener while the section is on screen
    let isObserving = false;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !isObserving) {
        window.addEventListener("scroll", onScroll, { passive: true });
        isObserving = true;
        onScroll();
      } else if (!entry.isIntersecting && isObserving) {
        window.removeEventListener("scroll", onScroll);
        isObserving = false;
      }
    }, { rootMargin: "200px" });

    if (outerRef.current) io.observe(outerRef.current);

    import("@/components/depth-gallery/Engine")
      .then(({ Engine }) => {
        if (destroyed || !canvasRef.current) return;
        engine = new Engine(canvasRef.current);
        engine.scroll.useWheel = false;
        return engine.init();
      })
      .then(() => {
        if (destroyed) return;
        updateCachedLayout();
        onScroll();
        window.addEventListener("resize", onResize, { passive: true });
      })
      .catch((err: unknown) => {
        console.error("TrophyRoom Engine init failed", err);
      });

    return () => {
      destroyed = true;
      io.disconnect();
      if (isObserving) window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (engine && typeof engine.dispose === "function") {
        engine.dispose();
      }
    };
  }, []);

  return (
    // 400vh outer: provides scroll runway. The inner section is sticky.
    <div ref={outerRef} style={{ height: "400vh", position: "relative" }}>
      <section
        ref={sectionRef}
        style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}
        className="relative w-full bg-[#FBE8CD]"
      >
        <div className="content absolute inset-0 w-full h-full">
          <canvas ref={canvasRef} className="webgl w-full h-full block" />
        </div>

        {/* Header Overlay */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          viewport={{ once: true }}
          className="absolute top-[5vmax] inset-x-0 z-20 text-center pointer-events-none px-4"
        >
          <p className="font-ui text-[10px] tracking-[0.5em] uppercase text-[#C9A84C] mb-3 font-semibold">The Vault</p>
          <h2 className="font-display text-4xl md:text-6xl text-zinc-900 leading-none">TROPHY ROOM</h2>
          <p className="font-ui mt-3 text-xs tracking-widest uppercase text-zinc-600">Scroll to explore the collection</p>
        </motion.div>
      </section>
    </div>
  );
}
