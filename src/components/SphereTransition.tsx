"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SphereTransition() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current, {
        y: 60,
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "center center",
          scrub: 1,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background video — kreativ video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/creat_kreativ.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Overlay: oq va biroz qora aralash */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.5) 100%)",
        }}
      />

      {/* Mission text */}
      <div ref={contentRef} className="relative z-10 text-center max-w-xl px-6">
        <p className="text-black/20 text-[10px] uppercase tracking-[0.5em] font-medium mb-4">
          Entity Core
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-black/80 tracking-tight leading-tight mb-4">
          Arxitektura va AI ni
          <br />
          <span className="text-red-500">birlashtirish</span>
        </h2>
        <p className="text-black/50 text-sm md:text-base leading-relaxed">
          Klassik arxitektura san&apos;ati bilan sun&apos;iy intellekt kuchini birga qo&apos;shib,
          kelajak tizimlarini loyihalash — mening asosiy maqsadim.
        </p>
      </div>
    </section>
  );
}
