"use client";

import { GalleryItem } from "@/data/gallery";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";

interface CircleGalleryFXProps {
  items: GalleryItem[];
}

export function CircleGalleryFX({ items }: CircleGalleryFXProps) {
  const [active, setActive] = useState<GalleryItem | null>(null);

  const rings = useMemo(() => {
    return [items.slice(0, 10), items.slice(10, 20), items.slice(20, 30)];
  }, [items]);

  return (
    <>
      <div className="hidden h-[72vh] items-center justify-center lg:flex">
        <div className="relative h-[620px] w-[620px]">
          {rings.map((ring, ringIndex) => {
            const size = 240 + ringIndex * 130;
            return (
              <motion.div
                key={ringIndex}
                className="absolute left-1/2 top-1/2 rounded-full border border-white/8"
                style={{
                  width: size,
                  height: size,
                  marginLeft: -size / 2,
                  marginTop: -size / 2
                }}
                animate={{ rotate: ringIndex % 2 === 0 ? 360 : -360 }}
                transition={{ duration: 30 - ringIndex * 7, repeat: Infinity, ease: "linear" }}
              >
                {ring.map((item, index) => {
                  const angle = (Math.PI * 2 * index) / ring.length;
                  const x = Math.cos(angle) * (size / 2);
                  const y = Math.sin(angle) * (size / 2);

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActive(item)}
                      className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border border-white/20 shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                      style={{ transform: `translate(${x}px, ${y}px)` }}
                    >
                      <Image src={item.src} alt={item.alt} fill sizes="80px" className="object-cover" />
                    </button>
                  );
                })}
              </motion.div>
            );
          })}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:hidden">
        {items.slice(0, 12).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item)}
            className="relative aspect-square overflow-hidden rounded-[22px] border border-white/10"
          >
            <Image src={item.src} alt={item.alt} fill sizes="50vw" className="object-cover" />
          </button>
        ))}
      </div>
      <AnimatePresence>
        {active ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="relative w-full max-w-3xl overflow-hidden rounded-[28px] border border-white/10 bg-[#101010]"
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.98, y: 12 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative aspect-[4/3]">
                <Image src={active.src} alt={active.alt} fill sizes="90vw" className="object-cover" />
              </div>
              <div className="space-y-3 p-6">
                <p className="text-xs uppercase tracking-[0.35em] text-[#C9A84C]">{active.category}</p>
                <p className="text-white/80">{active.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
