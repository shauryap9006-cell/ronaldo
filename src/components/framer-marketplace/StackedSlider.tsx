"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DEFAULT_IMAGES = [
  "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1614850523598-c216892552a2?w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=800&auto=format&fit=crop",
];

interface StackedSliderProps {
  images?: string[];
  className?: string;
}

export default function StackedSlider({ images = DEFAULT_IMAGES, className = "" }: StackedSliderProps) {
  const [cards, setCards] = useState(images);

  const moveToEnd = (fromIndex: number) => {
    const newCards = [...cards];
    const item = newCards.splice(fromIndex, 1)[0];
    newCards.push(item);
    setCards(newCards);
  };

  return (
    <div className={`relative w-[400px] h-[500px] flex items-center justify-center ${className}`}>
      <AnimatePresence>
        {cards.map((url, index) => {
          const isTop = index === 0;
          return (
            <motion.div
              key={`${url}-${index}`}
              style={{
                zIndex: cards.length - index,
              }}
              animate={{
                scale: 1 - index * 0.05,
                y: index * 20,
                opacity: 1 - index * 0.2,
              }}
              drag={isTop ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 100) {
                  moveToEnd(0);
                }
              }}
              className="absolute w-full h-full bg-zinc-900 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden cursor-grab active:cursor-grabbing border border-white/10"
            >
              <img
                src={url}
                alt="card"
                className="w-full h-full object-cover pointer-events-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
