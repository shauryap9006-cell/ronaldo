import { cn } from "@/utils/cn";

const labelMap = {
  sporting: "SCP",
  manutd: "MU",
  madrid: "RM",
  juventus: "J",
  alnassr: "AN",
  portugal: "PT",
  cr7: "CR7"
} as const;

const ringMap = {
  sporting: "#88D16C",
  manutd: "#FF8080",
  madrid: "#D4AF37",
  juventus: "#F5F5F5",
  alnassr: "#F5B800",
  portugal: "#FFCC00",
  cr7: "#C9A84C"
} as const;

interface ClubLogoProps {
  badge: keyof typeof labelMap;
  className?: string;
  invert?: boolean;
}

export function ClubLogo({ badge, className, invert = false }: ClubLogoProps) {
  const label = labelMap[badge];
  const ring = ringMap[badge];

  return (
    <div
      className={cn(
        "flex h-16 w-16 items-center justify-center rounded-full border text-sm font-semibold uppercase tracking-[0.25em] md:h-20 md:w-20",
        className
      )}
      style={{
        borderColor: ring,
        color: invert ? "#0A0A0A" : "#FAFAFA",
        background: invert ? "rgba(255,255,255,0.95)" : "rgba(10,10,10,0.95)",
        boxShadow: `0 0 0 1px ${ring}55, inset 0 0 40px ${ring}12`
      }}
      aria-label={`${label} crest`}
    >
      <span>{label}</span>
    </div>
  );
}
