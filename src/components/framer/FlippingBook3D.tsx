"use client";

import { FlipbookPage } from "@/data/flipbook";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface FlippingBook3DProps {
  pages: FlipbookPage[];
  index: number;
  onChange: (next: number) => void;
}

export function FlippingBook3D({ pages, index, onChange }: FlippingBook3DProps) {
  const clampedIndex = Math.min(Math.max(index, 0), pages.length - 1);
  const active = pages[clampedIndex];
  const next = pages[Math.min(clampedIndex + 1, pages.length - 1)];

  return (
    <div className="rounded-[32px] border border-white/10 bg-[#121212] p-4 md:p-6">
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        {[active, next].map((page, side) => (
          <article
            key={`${page.id}-${side}`}
            className="relative min-h-[360px] overflow-hidden rounded-[24px] border border-white/10 bg-black/20 md:min-h-[480px]"
          >
            <Image src={page.image} alt={page.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.08),transparent_18%,transparent_82%,rgba(255,255,255,0.08))]" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-xs uppercase tracking-[0.35em]" style={{ color: page.accent }}>
                {page.kicker}
              </p>
              <h3 className="mt-3 font-display text-4xl uppercase leading-none tracking-[0.08em] text-white md:text-5xl">
                {page.title}
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-7 text-white/70 md:text-base">{page.body}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between">
        <div className="text-xs uppercase tracking-[0.35em] text-white/40">
          Temporary spreads. Replaceable when final flipbook pages arrive.
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onChange(Math.max(0, clampedIndex - 1))}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
            aria-label="Previous pages"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="font-display text-2xl tracking-[0.12em] text-[#C9A84C]">
            {String(clampedIndex + 1).padStart(2, "0")} / {String(pages.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => onChange(Math.min(pages.length - 1, clampedIndex + 1))}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
            aria-label="Next pages"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
