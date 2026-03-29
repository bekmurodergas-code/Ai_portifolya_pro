"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function DiplomVideoSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".diplom-animate").forEach((el: any) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 90%" },
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full bg-white flex flex-col">
      {/* ─── 4-BO'LIM: VIDEO SHOWCASE — DIPLOM ORQA FON ─── */}
      <div className="relative w-full min-h-[80vh] flex flex-col items-center justify-center overflow-hidden">
        {/* Background video — Najot ta'lim diplom */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/videos/diplom.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        {/* Dark overlay */}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.8) 100%)",
          }}
        />
        {/* Text content */}
        <div className="relative z-10 text-center px-6 max-w-2xl diplom-animate">
          <p className="text-white/40 text-[10px] uppercase tracking-[0.5em] font-medium mb-4">
            Najot Ta&apos;lim Bitiruvchisi
          </p>
          <h3 className="text-3xl md:text-5xl font-bold text-white/95 tracking-tight leading-tight mb-4">
            Diplom Loyihasi
          </h3>
          <p className="text-white/60 text-sm md:text-base leading-relaxed">
            Arxitektura sohasidagi diplom loyiham taqdimoti — zamonaviy yondashuvlar va innovatsion yechimlar bilan.
          </p>
        </div>
      </div>

      {/* ─── ALOQA BO'LIMI ─── */}
      <div className="max-w-6xl w-full mx-auto px-4 md:px-8 py-20 pb-32 relative z-10 bg-white shadow-[0_-20px_50px_rgba(255,255,255,1)]">
        <div className="diplom-animate mb-12 text-center">
          <h3 className="section-title">Men bilan bog&apos;laning</h3>
          <p className="section-subtitle mt-2">Get in Touch</p>
        </div>
        <div className="diplom-animate flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="mailto:bekmurodergas@gmail.com"
            className="dark-glass-panel rounded-2xl px-8 py-4 text-white font-medium text-sm flex items-center gap-3 hover:scale-105 transition-transform"
          >
            📧 bekmurodergas@gmail.com
          </a>
          <a
            href="https://t.me/BekmurodErgashev"
            target="_blank"
            rel="noreferrer"
            className="dark-glass-panel rounded-2xl px-8 py-4 text-white font-medium text-sm flex items-center gap-3 hover:scale-105 transition-transform"
          >
            ✈️ Telegram
          </a>
          <a
            href="tel:+99899972593"
            className="dark-glass-panel rounded-2xl px-8 py-4 text-white font-medium text-sm flex items-center gap-3 hover:scale-105 transition-transform"
          >
            📞 +99899 972 59 30
          </a>
        </div>
      </div>
    </section>
  );
}
