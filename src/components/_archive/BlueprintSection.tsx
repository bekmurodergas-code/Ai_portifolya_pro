"use client";

import { motion } from "framer-motion";

export default function BlueprintSection() {
  const bots = [
    { title: "Huquqshunos Arxitektor", desc: "Qonun va normalar maslahatchisi", metric: "100% Legal Accuracy" },
    { title: "Visual Sense Master", desc: "Scenery va render ustasi", metric: "Vaqt tejash: 90%" },
    { title: "Startup Catalyst", desc: "Biznes operatsion miya", metric: "Xatolik: 0%" },
  ];

  return (
    <section className="relative w-full min-h-screen py-32 px-6 flex flex-col items-center justify-center bg-black border-t border-white/5 overflow-hidden">

      {/* Tiniq orqa fon rasmi (bg_anti_gravity) */}
      <div 
        className="absolute inset-0 z-0 opacity-40 bg-center bg-cover bg-no-repeat transition-opacity duration-1000"
        style={{ backgroundImage: "url('/images/bg_anti_gravity.png')" }}
      />
      {/* Qoraytirilgan gradient shisha ekrani - matn aniq o'qilishi uchun */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-black/80 to-black/60" />

      {/* Blueprint grid pattern overlay (qo'shimcha texnologik his qo'shish uchun) */}
      <div className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none mix-blend-screen"
        style={{
          backgroundImage: "linear-gradient(rgba(0,100,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,100,255,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }}
      />

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="z-10 text-center mb-24 relative">
        <h2 className="text-3xl md:text-5xl font-mono text-cyan-500 uppercase tracking-widest drop-shadow-[0_0_15px_rgba(0,240,255,0.3)]">
          The Blueprint <span className="text-white opacity-20">|</span> Prompts
        </h2>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-10 md:gap-5 z-10 max-w-6xl w-full justify-center relative">
        {bots.map((b, i) => (
          <motion.div
            key={i}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            className="flex-1 glass-panel-dark p-8 rounded-xl border-dashed border border-cyan-500/30 hover:border-cyan-400 group relative transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] bg-black/60 backdrop-blur-xl"
          >
            {/* Tech line decorations */}
            <div className="absolute top-0 left-4 w-[1px] h-4 bg-cyan-500" />
            <div className="absolute top-0 right-4 w-[1px] h-2 bg-cyan-500/50" />

            <h3 className="text-sm text-cyan-300 font-mono uppercase tracking-widest mb-3 drop-shadow-[0_0_8px_rgba(0,240,255,0.5)]">{b.title}</h3>
            <p className="text-gray-300 text-xs tracking-wider mb-8 italic">&quot;{b.desc}&quot;</p>

            {/* Blueprint metric schema */}
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full border border-cyan-400 bg-black shadow-[0_0_10px_#00f0ff] group-hover:animate-pulse" />
              <div className="h-[1px] flex-1 bg-cyan-500/20 group-hover:bg-cyan-500/50 transition-colors" />
              <span className="text-xs font-mono text-white opacity-90 font-bold">{b.metric}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
