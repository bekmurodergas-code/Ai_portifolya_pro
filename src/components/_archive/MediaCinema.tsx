"use client";

import { motion } from "framer-motion";

const mediaItems = [
  {
    title: "AI Interior Design",
    category: "Generative Art",
    gradient: "linear-gradient(135deg, #1a0000 0%, #330000 50%, #1a0000 100%)",
    aspect: "aspect-[4/3]",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Neural Architecture",
    category: "3D Render",
    gradient: "linear-gradient(135deg, #000d1a 0%, #001a33 50%, #000d1a 100%)",
    aspect: "aspect-[3/4]",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Smart City Vision",
    category: "Concept Art",
    gradient: "linear-gradient(135deg, #0d0d00 0%, #1a1a00 50%, #0d0d00 100%)",
    aspect: "aspect-[4/3]",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Holographic UI",
    category: "UX Prototype",
    gradient: "linear-gradient(135deg, #0a000d 0%, #1a001a 50%, #0a000d 100%)",
    aspect: "aspect-[3/4]",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Data Flow Map",
    category: "Infographic",
    gradient: "linear-gradient(135deg, #001a0d 0%, #00331a 50%, #001a0d 100%)",
    aspect: "aspect-[4/3]",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Prompt Interface",
    category: "AI Product",
    gradient: "linear-gradient(135deg, #0d0a00 0%, #1a1400 50%, #0d0a00 100%)",
    aspect: "aspect-[4/3]",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop"
  },
];

export default function MediaCinema() {
  return (
    <section className="relative w-full py-32 px-6 flex flex-col items-center bg-[#050505] border-t border-white/5">
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl md:text-5xl font-black text-white/50 mb-20 uppercase tracking-[0.2em] transform -skew-x-12"
      >
        The AI <span className="text-red-500 shadow-[0_0_20px_#ff1a1a]">Cinema</span>
      </motion.h2>

      {/* Masonry Grid */}
      <div className="columns-1 sm:columns-2 md:columns-3 gap-4 max-w-7xl w-full">
        {mediaItems.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className={`w-full border border-white/10 rounded-xl mb-4 overflow-hidden relative group break-inside-avoid ${item.aspect} transition-all duration-500 hover:border-white/30 cursor-pointer bg-cover bg-center`}
            style={{ 
              backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7)), url(${item.image})` 
            }}
          >
            {/* Hover Video Element */}
            <video 
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-40 transition-opacity duration-[1500ms] pointer-events-none"
              src="/videos/sayt_uchun.mp4"
              muted
              loop
              playsInline
              // Native DOM events to play/pause locally
              onMouseEnter={(e) => (e.target as HTMLVideoElement).play()}
              onMouseLeave={(e) => (e.target as HTMLVideoElement).pause()}
            />

            {/* Animated scan line */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity" />

            {/* Content overlay on hover */}
            <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-black/50 backdrop-blur-[2px] z-10">
              <span className="text-white/90 font-mono tracking-widest text-xs border px-4 py-2 border-white/20 rounded mb-3 shadow-[0_0_20px_rgba(255,0,0,0.2)] bg-black/40">
                {item.title}
              </span>
              <span className="text-red-400/80 text-[10px] font-mono tracking-[0.3em] uppercase drop-shadow-[0_0_8px_rgba(255,0,0,1)]">
                {item.category}
              </span>
            </div>

            {/* Subtle corner decorations */}
            <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            {/* Default state label */}
            <div className="absolute bottom-4 left-4 z-0">
              <span className="text-[10px] text-white/15 font-mono tracking-[0.3em] uppercase group-hover:opacity-0 transition-opacity">
                {item.category}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
