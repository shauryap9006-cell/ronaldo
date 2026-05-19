import { cn } from "@/utils/cn";

interface EraLabelProps {
  title: string;
  years: string;
  accent?: string;
  align?: "left" | "center";
  className?: string;
}

export function EraLabel({ title, years, accent = "#C9A84C", align = "left", className }: EraLabelProps) {
  return (
    <div className={cn("space-y-2", align === "center" && "text-center", className)}>
      <p
        className="font-display text-5xl uppercase leading-none tracking-[0.08em] md:text-7xl"
        style={{ textShadow: "0 10px 40px rgba(0,0,0,0.25)" }}
      >
        {title}
      </p>
      <p className="font-accent text-sm uppercase tracking-[0.45em] md:text-base" style={{ color: accent }}>
        {years}
      </p>
    </div>
  );
}
