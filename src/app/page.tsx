"use client";

import dynamic from "next/dynamic";
import WebPreloader from "@/components/framer-marketplace/WebPreloader";
import Hero from "@/components/sections/Hero";
import MotionBackground from "@/components/ui/MotionBackground";
import GallerySection from "@/components/sections/GallerySection";

const HorizontalEraTimeline = dynamic(() => import("@/components/sections/HorizontalEraTimeline"), { ssr: false });
const AchievementsMarquee = dynamic(() => import("@/components/sections/AchievementsMarquee"), { ssr: false });
const PortugalSection = dynamic(() => import("@/components/sections/PortugalSection"), { ssr: false });
const MagazineSection = dynamic(() => import("@/components/sections/MagazineSection"), { ssr: false });
const StatsSection = dynamic(() => import("@/components/sections/StatsSection"), { ssr: false });
const TrophyRoom = dynamic(() => import("@/components/sections/TrophyRoom"), { ssr: false });
const LegacyGrid = dynamic(() => import("@/components/sections/LegacyGrid"), { ssr: false });
const GlobalClickSound = dynamic(() => import("@/components/ui/GlobalClickSound"), { ssr: false });

export default function Home() {
  return (
    <WebPreloader>
      <GlobalClickSound />
      <main id="main-content" className="relative bg-[#050505] text-white">
        <MotionBackground />
        <Hero />
        <AchievementsMarquee />
        <HorizontalEraTimeline />
        <AchievementsMarquee />
        <PortugalSection />
        <LegacyGrid />
        <TrophyRoom />
        <StatsSection />
        <MagazineSection />
       <GallerySection />   {/* Direct import — no double-dynamic, no overflow-hidden wrapper */}
      
      </main>
    </WebPreloader>
  );
}