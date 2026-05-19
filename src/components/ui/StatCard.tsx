import { cn } from "@/utils/cn";
import { ReactNode } from "react";

interface StatCardProps {
  value: ReactNode;
  label: string;
  tone?: "dark" | "light";
  className?: string;
}

export function StatCard({ value, label, tone = "dark", className }: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-[24px] border p-5 transition-transform duration-300 hover:-translate-y-1",
        tone === "dark"
          ? "border-white/10 bg-black/80 text-white"
          : "border-black/10 bg-white/90 text-black",
        className
      )}
    >
      <div className="font-display text-4xl leading-none tracking-[0.08em] md:text-5xl">{value}</div>
      <div className={cn("mt-3 text-xs uppercase tracking-[0.28em]", tone === "dark" ? "text-white/55" : "text-black/55")}>
        {label}
      </div>
    </div>
  );
}
