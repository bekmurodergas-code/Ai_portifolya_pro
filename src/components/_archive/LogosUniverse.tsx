"use client";

import { motion } from "framer-motion";

const techLogos = [
  { name: "Python", icon: "🐍", top: 12, left: 5, size: 120 },
  { name: "React", icon: "⚛️", top: 8, left: 35, size: 130 },
  { name: "NextJS", icon: "▲", top: 5, left: 68, size: 110 },
  { name: "TensorFlow", icon: "🧠", top: 45, left: 15, size: 140 },
  { name: "Figma", icon: "🎨", top: 50, left: 55, size: 115 },
  { name: "Node.js", icon: "⬢", top: 38, left: 78, size: 125 },
  { name: "Docker", icon: "🐳", top: 72, left: 8, size: 118 },
  { name: "GPT", icon: "✦", top: 75, left: 42, size: 135 },
  { name: "Supabase", icon: "⚡", top: 68, left: 72, size: 112 },
];

export default function LogosUniverse() {
  return (
    <section className="relative w-full min-h-screen py-32 px-6 flex items-center justify-center bg-black overflow-hidden border-t border-white/5">
      <div className="absolute top-10 left-10 text-xs font-mono text-gray-700 tracking-[0.4em] uppercase">
        Sector: Tech Universe
      </div>

      {/* Section subtitle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute top-24 left-0 right-0 text-center z-10"
      >
        <p className="text-gray-600 text-xs font-mono tracking-[0.5em] uppercase">
          Texnologiya Ekotizimi
        </p>
      </motion.div>

      {/* Logos map */}
      <div className="relative w-full max-w-5xl mx-auto" style={{ height: "70vh" }}>
        {techLogos.map((logo, i) => (
          <motion.div
            key={i}
            className="absolute rounded-2xl glass-panel-dark flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-white/30 transition-colors duration-500 shadow-[0_0_20px_transparent] hover:shadow-[0_0_40px_rgba(255,255,255,0.15)]"
            style={{
              top: `${logo.top}%`,
              left: `${logo.left}%`,
              width: `${logo.size}px`,
              height: `${logo.size}px`,
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -15 + (i % 3) * 5, 0],
              x: [0, 8 - (i % 2) * 16, 0],
            }}
            transition={{
              opacity: { delay: 0.1 * i, duration: 0.6 },
              scale: { delay: 0.1 * i, duration: 0.6 },
              y: { duration: 4 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: 0.1 * i },
              x: { duration: 5 + (i % 2), repeat: Infinity, ease: "easeInOut", delay: 0.1 * i },
            }}
            whileHover={{ scale: 1.3, zIndex: 50 }}
          >
            <span className="text-2xl">{logo.icon}</span>
            <span className="text-white/40 text-[10px] font-mono tracking-widest uppercase">
              {logo.name}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
