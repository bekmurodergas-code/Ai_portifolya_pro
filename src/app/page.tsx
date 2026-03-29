"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroSection from "@/components/HeroSection";
import SphereTransition from "@/components/SphereTransition";
import CreativeGallery from "@/components/CreativeGallery";
import AboutAndPanels from "@/components/AboutAndPanels";
import DiplomVideoSection from "@/components/DiplomVideoSection";

export default function Home() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
  }, []);

  return (
    <main className="flex flex-col w-full relative min-h-screen selection:bg-red-500/30 selection:text-black">
      {/* 1-Sahifa: Video + Xush kelibsiz */}
      <HeroSection />

      {/* 2-Sahifa: About Me + Panellar (+ ochiladigan PromptWorks) */}
      <AboutAndPanels />

      {/* 3-Sahifa: Kreativ Video Transition */}
      <SphereTransition />

      {/* NEW: Kreativ Rasmlar va Videolar Gallery */}
      <CreativeGallery />

      {/* 4-Sahifa: Diplom Video + Aloqa */}
      <DiplomVideoSection />
    </main>
  );
}
