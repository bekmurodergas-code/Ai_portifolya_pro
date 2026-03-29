"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play } from "lucide-react";

export default function CreativeGallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".gallery-item").forEach((el: any) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
          },
          y: 60,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const images = [
    { src: "/gallery/Gemini_Generated_Image_tdc8jstdc8jstdc8.png", title: "AI Generation 1" },
    { src: "/gallery/image_2026-02-12_22-48-27.png", title: "AI Generation 2" },
    { src: "/gallery/image_2026-02-12_22-54-11.png", title: "AI Generation 3" },
    { src: "/gallery/Ultrarealistic_black_horse_2k_202602131538.jpeg", title: "Ultrarealistic Render", span: true },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen py-20 md:py-32 px-4 md:px-8 bg-black/95 flex flex-col items-center"
    >
      <div className="text-center mb-16 gallery-item flex justify-center items-center flex-col z-10 relative">
        <h2 
          className="text-4xl md:text-5xl lg:text-6xl font-black text-white animate-pulse tracking-tighter"
          style={{ textShadow: "0 0 15px rgba(255,0,0,0.8), 0 0 30px rgba(255,0,0,0.6), 0 0 45px rgba(255,0,0,0.4)" }}
        >
          Kreativ Rasmlar va Videolar
        </h2>
        <p className="text-white/50 uppercase tracking-[0.2em] text-xs mt-2 font-medium">
          Art & Digital Creation
        </p>
      </div>

      <div className="max-w-7xl w-full columns-1 md:columns-2 gap-6 space-y-6">
        {/* Creative Video Item */}
        <div className="gallery-item group relative rounded-2xl overflow-hidden cursor-pointer dark-glass-panel mb-6 w-full inline-block shadow-[0_0_15px_rgba(255,0,0,0.1)] hover:shadow-[0_0_30px_rgba(255,0,0,0.4)] transition-all duration-500">
          <video
            className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-700"
            src="/gallery/Video_Yaratish_So_rovi_Qabul_Qilindi.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
            <h3 className="text-white font-bold text-xl drop-shadow-lg">
              Kreativ Video Yaratish
            </h3>
            <div className="w-10 h-10 rounded-full bg-red-500/80 flex items-center justify-center text-white backdrop-blur-sm group-hover:scale-110 transition-transform">
              <Play className="w-5 h-5 ml-1" />
            </div>
          </div>
          {/* Red Hover Aura border effect */}
          <div className="absolute inset-0 border-2 border-transparent group-hover:border-red-500/50 rounded-2xl transition-colors duration-500 pointer-events-none" />
        </div>

        {/* Gallery Images */}
        {images.map((img, idx) => (
          <div
            key={idx}
            className="gallery-item group relative rounded-2xl overflow-hidden cursor-pointer dark-glass-panel mb-6 w-full inline-block shadow-[0_0_15px_rgba(255,0,0,0.05)] hover:shadow-[0_0_25px_rgba(255,0,0,0.3)] transition-all duration-500"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img.src}
              alt={img.title}
              className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm pointer-events-none">
              <span className="text-red-400 font-bold uppercase tracking-wider text-sm border border-red-500/50 px-4 py-2 rounded-full bg-black/50">
                {img.title}
              </span>
            </div>
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-red-500/30 rounded-2xl transition-colors duration-500 pointer-events-none" />
          </div>
        ))}
      </div>

      {/* PDF Download Section */}
      <div className="mt-20 gallery-item">
        <a
          href="/gallery/logolar%20(2).pdf"
          target="_blank"
          rel="noreferrer"
          className="relative overflow-hidden group flex items-center gap-3 px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:border-red-500/50 hover:bg-red-500/10 transition-all duration-300 backdrop-blur-md"
        >
          <div className="absolute inset-0 bg-red-500/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          <span className="relative z-10 text-white font-medium">Logolar To&apos;plamini Ko&apos;rish (PDF)</span>
          <svg className="relative z-10 w-5 h-5 text-white/50 group-hover:text-red-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        </a>
      </div>
    </section>
  );
}
