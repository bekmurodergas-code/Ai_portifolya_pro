"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const glitchOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.3, 0.8], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[150vh] flex flex-col justify-start overflow-hidden bg-black"
    >
      {/* Sticky Container for Hero Content */}
      <div className="sticky top-0 w-full h-screen flex flex-col items-center justify-center">

        {/* Animated Background Layer */}
        <motion.div
          style={{ scale }}
          className="absolute inset-0 z-0"
        >
          {/* Hero Video Background */}
          <video
            className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-lighten pointer-events-none"
            src="/videos/liquid_metal.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
          {/* Subtle animated grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
          {/* Pitch black overlay gradient to blend into UI */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        </motion.div>

        {/* Shadow Portrait / Glitch layer */}
        <motion.div
          style={{ opacity: glitchOpacity }}
          className="absolute z-10 w-full h-full flex items-center justify-center pointer-events-none"
        >
          <div className="relative w-full max-w-full px-4 h-[400px]">
            {/* The Black-on-Black mask reveals the portrait */}
            <h1 className="black-on-black-text text-5xl sm:text-7xl md:text-9xl font-black uppercase tracking-[0.05em] sm:tracking-[0.1em] md:tracking-[0.2em] text-center w-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              ARCHITECT
            </h1>
          </div>
        </motion.div>

        {/* Scroll Reveal Text Layer */}
        <motion.div
          style={{ opacity: textOpacity }}
          className="z-20 text-center max-w-4xl px-6"
        >
          <h2 className="text-4xl md:text-7xl font-mono text-white tracking-tighter mb-6 shadow-[0_0_40px_rgba(255,255,255,0.2)]">
            THE MASTER PLAN
          </h2>
          <p className="text-gray-400 text-sm md:text-base tracking-[0.3em] uppercase leading-loose">
            Bekmurod Ergashev | AI Arxitektura va Tizimlar muhandisligi
          </p>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-24 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-70">
          <span className="text-[10px] text-red-500 uppercase tracking-[0.3em] mb-3 font-mono">Scroll to Explore</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-red-500 via-red-500/50 to-transparent animate-bounce" />
        </div>
      </div>
    </section>
  );
}
