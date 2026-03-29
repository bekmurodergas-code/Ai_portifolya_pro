"use client";

import { motion } from "framer-motion";

const startups = [
  {
    name: "Project Alpha",
    desc: "AI-Based Architecture Planning",
    status: "Faol",
    color: "#ff1a1a",
  },
  {
    name: "CRM Architecture",
    desc: "Intelligent Client Management",
    status: "Ishlab chiqilmoqda",
    color: "#3b82f6",
  },
  {
    name: "Socratic AI",
    desc: "Education Through Dialogue",
    status: "Tadqiqot",
    color: "#a855f7",
  },
];

export default function StartupsPortal() {
  return (
    <section className="relative w-full min-h-screen py-32 px-6 bg-black flex flex-col items-center justify-center border-t border-white/5 overflow-hidden">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-2xl font-mono text-gray-500 uppercase tracking-[0.5em] mb-16 z-10"
      >
        Startups Portal
      </motion.h2>

      <div className="flex flex-wrap gap-8 justify-center z-10">
        {startups.map((portal, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            className="w-64 h-80 rounded-full border border-gray-800 bg-[#070707] flex flex-col items-center justify-center cursor-pointer transition-all duration-700 group relative overflow-hidden"
            style={{
              boxShadow: `0 0 10px rgba(0,0,0,0.5)`,
            }}
          >
            {/* Hover glow ring */}
            <div
              className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              style={{
                boxShadow: `inset 0 0 60px ${portal.color}15, 0 0 40px ${portal.color}10`,
              }}
            />

            {/* Status indicator */}
            <span
              className="text-[8px] font-mono tracking-[0.3em] uppercase mb-4 px-3 py-1 rounded-full border opacity-60 group-hover:opacity-100 transition-opacity"
              style={{
                color: portal.color,
                borderColor: `${portal.color}40`,
              }}
            >
              {portal.status}
            </span>

            <span className="text-xs text-gray-400 font-mono tracking-widest group-hover:text-white transition-colors duration-500">
              {portal.name}
            </span>

            <p className="text-[10px] text-gray-600 font-mono tracking-wider mt-2 text-center px-6 group-hover:text-gray-400 transition-colors duration-500">
              {portal.desc}
            </p>

            <div
              className="mt-6 w-4 h-4 rounded-full animate-pulse"
              style={{
                backgroundColor: `${portal.color}40`,
                boxShadow: `0 0 10px ${portal.color}30`,
              }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
