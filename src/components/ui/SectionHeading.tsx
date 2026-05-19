import { cn } from "@/utils/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  tone = "dark",
  className
}: SectionHeadingProps) {
  const text = tone === "dark" ? "text-white" : "text-black";
  const sub = tone === "dark" ? "text-white/64" : "text-black/60";

  return (
    <div className={cn("max-w-3xl space-y-4", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? <p className={cn("text-xs uppercase tracking-[0.45em]", sub)}>{eyebrow}</p> : null}
      <h2 className={cn("font-display text-5xl uppercase leading-none tracking-[0.08em] md:text-7xl", text)}>{title}</h2>
      {body ? <p className={cn("max-w-2xl text-base leading-7 md:text-lg", sub)}>{body}</p> : null}
    </div>
  );
}
