"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TEMP_DATA = [
  { id: 1, type: "image", src: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=800&auto=format&fit=crop", title: "Cyber Concept" },
  { id: 2, type: "code", src: "system.init() -> Matrix 0.9", title: "Core Logic" },
  { id: 3, type: "image", src: "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=800&auto=format&fit=crop", title: "AI Model UI" },
  { id: 4, type: "image", src: "https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=800&auto=format&fit=crop", title: "Generative Architecture" },
];

export default function AiGallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Staggered reveal of blocks
      const blocks = gsap.utils.toArray(".gallery-block");
      blocks.forEach((block: any, i) => {
        gsap.from(block, {
          scrollTrigger: {
            trigger: block,
            start: "top 85%",
          },
          y: 60,
          opacity: 0,
          duration: 1.2,
          ease: "expo.out",
          delay: i * 0.1,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="ai-gallery" ref={sectionRef} className="w-full min-h-screen py-32 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="mb-20">
        <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4">Prompt Engineering.</h2>
        <p className="text-gray-500 max-w-xl text-lg">Mukammal vizual renderlar va sun'iy intellekt tizimlari uchun arxitektura modellari galeriyasi.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* We keep the first slot for the user's specific embedded video if needed, but for now it's mapping the dummy data */}
        
        {TEMP_DATA.map((item) => (
          <div 
            key={item.id} 
            className={`gallery-block relative rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 ${
              item.id === 1 ? 'md:col-span-2 md:row-span-2 aspect-[16/10]' : 'aspect-square'
            } group`}
          >
            {item.type === "image" ? (
              <img 
                src={item.src} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
              />
            ) : (
              <div className="w-full h-full bg-black p-8 flex flex-col justify-between text-green-400 font-mono text-sm leading-relaxed overflow-hidden">
                <div className="opacity-50 text-xs text-white mb-4">// System Process</div>
                <code>{item.src}</code>
                <div className="mt-8">_</div>
              </div>
            )}
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
              <h3 className="text-white font-medium">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
