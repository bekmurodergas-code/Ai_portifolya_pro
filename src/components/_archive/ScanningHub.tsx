"use client";

import { motion } from "framer-motion";

const telegramBots = [
  {
    title: "Huquqshunos Bot",
    desc: "Qurilish qonunlari va normalarini tezkor tekshirish uchun sun'iy intellekt yordamchisi.",
    status: "Active",
    handle: "@huquqshunos_bot",
    color: "#22c55e",
  },
  {
    title: "Visual Render Bot",
    desc: "Arxitekturalik vizualizatsiya va render generatsiyasi uchun AI agent.",
    status: "Active",
    handle: "@visual_render_bot",
    color: "#3b82f6",
  },
  {
    title: "Startup Analyst Bot",
    desc: "Biznes-rejalar tahlili, moliyaviy prognoz va bozor tadqiqoti avtomatlashtirilgan.",
    status: "Beta",
    handle: "@startup_analyst_bot",
    color: "#f59e0b",
  },
];

export default function ScanningHub() {
  return (
    <section className="w-full py-40 px-6 bg-[#020202] border-t border-white/5 flex flex-col items-center">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-white/20 text-xl font-mono tracking-widest uppercase mb-16"
      >
        Telegram Bots Hub
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full">
        {telegramBots.map((bot, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            className="glass-panel-dark p-6 rounded-lg relative overflow-hidden group cursor-pointer"
          >
            {/* The scanning neon line effect */}
            <div
              className="absolute top-0 left-0 w-full h-[2px] transform -translate-y-[100px] group-hover:translate-y-[250px] transition-transform duration-[2000ms] pointer-events-none"
              style={{
                background: bot.color,
                boxShadow: `0 0 20px ${bot.color}`,
              }}
            />

            {/* Status badge */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm text-gray-300 font-mono uppercase tracking-wider">
                {bot.title}
              </h3>
              <span
                className="text-[9px] font-mono tracking-widest px-2 py-0.5 rounded-full border"
                style={{
                  color: bot.color,
                  borderColor: `${bot.color}40`,
                  backgroundColor: `${bot.color}10`,
                }}
              >
                {bot.status}
              </span>
            </div>

            <p className="text-xs text-gray-500 mb-6 leading-relaxed">{bot.desc}</p>

            {/* Bot handle + link indicator */}
            <div className="flex items-center justify-between">
              <div
                className="flex items-center gap-2 text-[11px] font-mono tracking-wider opacity-50 group-hover:opacity-100 transition-opacity"
                style={{ color: bot.color }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21.198 2.433a2.242 2.242 0 0 0-1.022.215l-8.609 3.33c-2.068.8-4.133 1.598-5.724 2.21a405 405 0 0 0-2.849 1.09c-.42.17-.823.35-.97.468-.145.116-.34.398-.363.727-.024.346.139.644.27.79.133.148.367.27.525.344.668.306 2.134 1 3.089 1.444l2.191 6.388c.14.39.458.7.84.803.17.046.363.052.54.006a1.017 1.017 0 0 0 .443-.254l3.186-2.878 3.8 2.875a1.122 1.122 0 0 0 1.145.166c.37-.145.64-.467.742-.852L22.896 3.546c.117-.476.004-.944-.307-1.199a1.17 1.17 0 0 0-.39-.166z" />
                </svg>
                {bot.handle}
              </div>

              <div
                className="w-2 h-2 rounded-full animate-pulse"
                style={{
                  backgroundColor: bot.color,
                  boxShadow: `0 0 8px ${bot.color}`,
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
