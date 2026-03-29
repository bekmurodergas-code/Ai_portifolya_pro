"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

export default function HeroSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const sloganRef = useRef<HTMLParagraphElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.from(titleRef.current, { y: 80, opacity: 0, duration: 1.4, delay: 0.3 })
      .from(sloganRef.current, { y: 40, opacity: 0, duration: 1 }, "-=0.6")
      .from(scrollRef.current, { opacity: 0, duration: 0.8 }, "-=0.3");
  }, []);

  return (
    <section className="relative w-full h-screen flex items-end justify-center overflow-hidden bg-black pb-[15vh]">
      {/* Full-screen background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/liquid_metal.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Very subtle overlay — keeps video visible */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30 z-[1]" />

      {/* Text content — positioned lower */}
      <div className="relative z-10 text-center flex flex-col items-center px-6">
        {/* "Xush kelibsiz!" with red border glow on hover */}
        <motion.div
          ref={titleRef}
          whileHover={{
            borderColor: "rgba(255, 0, 0, 0.7)",
            boxShadow: "0 0 30px rgba(255, 0, 0, 0.2), inset 0 0 30px rgba(255, 0, 0, 0.05)",
          }}
          transition={{ duration: 0.4 }}
          className="border-2 border-white/10 rounded-2xl px-10 py-6 md:px-16 md:py-8 backdrop-blur-sm bg-black/20"
          style={{ cursor: "none" }}
        >
          <h1
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight"
            style={{
              letterSpacing: "-0.03em",
              color: "rgba(255, 255, 255, 0.75)",
              textShadow: "0 2px 30px rgba(0,0,0,0.4)",
            }}
          >
            Xush kelibsiz!
          </h1>
        </motion.div>

        <p
          ref={sloganRef}
          className="mt-6 text-white/50 text-sm sm:text-base md:text-lg tracking-[0.15em] uppercase font-medium"
        >
          AI Arxitekturasi &bull; Prompt Injiniringi
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-white/30 uppercase tracking-[0.25em] font-medium">
          Scroll
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
