"use client";

import type { Trophy } from "@/data/trophies";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

interface StackedSliderProps {
  cards: Trophy[];
}

export function StackedSlider({ cards }: StackedSliderProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setIndex((current) => (current + 1) % cards.length);
      if (event.key === "ArrowLeft") setIndex((current) => (current - 1 + cards.length) % cards.length);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cards.length]);

  const prev = cards[(index - 1 + cards.length) % cards.length];
  const active = cards[index];
  const next = cards[(index + 1) % cards.length];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="text-xs uppercase tracking-[0.35em] text-white/45">Use arrows or swipe-style buttons</div>
        <div className="font-display text-3xl tracking-[0.12em] text-[#C9A84C]">
          {String(index + 1).padStart(2, "0")} / {String(cards.length).padStart(2, "0")}
        </div>
      </div>
      <div className="relative mx-auto h-[72vh] max-w-5xl">
        {[prev, next].map((card, offsetIndex) => {
          const side = offsetIndex === 0 ? -1 : 1;
          return (
            <motion.div
              key={`${card.id}-${side}`}
              className="absolute inset-0 hidden overflow-hidden rounded-[28px] border border-white/10 bg-black/30 lg:block"
              animate={{
                scale: 0.92,
                x: side * 120,
                y: 30,
                rotate: side * 5,
                opacity: 0.4
              }}
              transition={{ duration: 0.45 }}
            >
              <Image src={card.image} alt={card.name} fill sizes="70vw" className="object-cover opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
            </motion.div>
          );
        })}
        <AnimatePresence mode="wait">
          <motion.article
            key={active.id}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) setIndex((current) => (current + 1) % cards.length);
              if (info.offset.x > 80) setIndex((current) => (current - 1 + cards.length) % cards.length);
            }}
            className="absolute inset-0 overflow-hidden rounded-[32px] border border-white/10 bg-[#0F0F0F] shadow-glow"
            initial={{ opacity: 0, scale: 0.96, y: 32 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -30 }}
            transition={{ duration: 0.45 }}
          >
            <Image src={active.image} alt={active.name} fill sizes="(max-width: 1024px) 92vw, 80vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 md:p-10">
              <p className="text-xs uppercase tracking-[0.35em] text-[#C9A84C]">{active.club}</p>
              <h3 className="font-display text-4xl uppercase leading-none tracking-[0.08em] text-white md:text-6xl">
                {active.name}
              </h3>
              <div className="flex flex-wrap gap-3 text-sm text-white/75">
                <span>{active.year}</span>
                <span>&bull;</span>
                <span>{active.competition}</span>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
      <div className="flex justify-center gap-3">
        <button
          type="button"
          onClick={() => setIndex((current) => (current - 1 + cards.length) % cards.length)}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
          aria-label="Previous honour"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => setIndex((current) => (current + 1) % cards.length)}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
          aria-label="Next honour"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
