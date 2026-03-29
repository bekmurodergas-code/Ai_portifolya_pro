"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* ────────────────── DATA ────────────────── */

const superPrompts = [
  {
    icon: "🏛",
    title: "Siyosat orqali tarixda qolish",
    description:
      "Bu prompt yordamida siyosiy strategiya va tarixiy meros yaratishni AI orqali loyihalash mumkin. Rejalashtirish va tahlil 3-4 baravar tezlashadi.",
    result: "3-4X tezlashdi",
    color: "from-red-500/10 to-red-900/10",
  },
  {
    icon: "⚡",
    title: "Har qanday ishni 5X qilish",
    description:
      "Universal samaradorlik promti — istalgan vazifani AI yordamida 5 barobar tezroq va sifatliroq yakunlash imkonini beradi.",
    result: "5X samaradorlik",
    color: "from-orange-500/10 to-red-900/10",
  },
  {
    icon: "🎬",
    title: "Senarist Promti",
    description:
      "Professional ssenariy yozish uchun maxsus prompt. Film, reklama, YouTube va qisqa metrajli videolar uchun ssenariy generatsiya qiladi.",
    result: "Professional ssenariylar",
    color: "from-purple-500/10 to-red-900/10",
  },
];

const gemBots = [
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Baxtiyor Oilam",
    description:
      "Oilalar uchun AI yordamchisi. Oilaviy muammolarga yechim topish, munosabatlarni yaxshilash va farzand tarbiyasi bo'yicha maslahat beradi.",
    tag: "Lifestyle",
  },
  {
    icon: "⚖️",
    title: "Huquqshunos Arxitektor",
    description:
      "Arxitektorlar uchun huquqiy maslahatchi bot. Qurilish qonunlari, normativlar va standartlar bo'yicha tezkor AI maslahat.",
    tag: "Professional",
  },
  {
    icon: "📜",
    title: "Alisher Navoiy Portreti",
    description:
      "Zamonaviy o'zbek tilini Alisher Navoiy tilida gapirtiruvchi noyob bot. Klassik va zamonaviy tillarning o'zaro munosabatini o'rganish imkoniyati.",
    tag: "Madaniyat",
  },
];

const youtubeVideos = [
  {
    title: "SUSANBIL AI Animatsiya",
    embedId: "70zFYGTy8xY",
    url: "https://www.youtube.com/watch?v=70zFYGTy8xY",
    desc: "Sun'iy intellekt yordamida yaratilgan ilk to'liq metrajli AI animatsion loyihasi tajribasi."
  },
  {
    title: "AI Multfilm #2",
    embedId: "Ukjsbt5BKCI",
    url: "https://youtu.be/Ukjsbt5BKCI",
    desc: "Arxitektura va sun'iy intellekt uyg'unligida yaratilgan vizual hikoya."
  },
  {
    title: "AI Multfilm #3",
    embedId: "TngpstVdCZY",
    url: "https://youtu.be/TngpstVdCZY",
    desc: "AI yordamida 3D muhitlar va xarakterlar dizayni namoyishi."
  },
  {
    title: "AI Multfilm #4",
    embedId: "Ml_Iu_RrIAI",
    url: "https://youtu.be/Ml_Iu_RrIAI",
    desc: "Qisqa metrajli kreativ AI kompozitsiya va harakatlanuvchi grafikalar."
  },
];

const telegramBots = [
  {
    title: "Huquqshunos Bot",
    desc: "Qurilish qonunlari va normalarini tezkor tekshirish uchun AI yordamchisi.",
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

const startups = [
  {
    name: "Office AI Pro",
    desc: "AI-Based Architecture & Office Automation",
    url: "https://oficeaipro.vercel.app/",
    status: "Faol",
  },
  {
    name: "Memoriy Yechimlar",
    desc: "Intelligent Memory Solutions Platform",
    url: "https://memoriy-yechimlar-nub2llb.gamma.site/",
    status: "Faol",
  },
  {
    name: "Arxitektura Ishlab Chiqarish",
    desc: "Architecture Production System",
    url: "https://arxitektura-ishlab-chiqa-swkz6d1.gamma.site/",
    status: "Faol",
  },
];

/* ────────────────── COMPONENT ────────────────── */

export default function PromptWorks() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP removed completely here because it causes deep coordinate conflicts with Framer Motion
    // expanding arrays. Now all elements inside PromptWorks will display seamlessly and natively!
  }, []);

  return (
    <div ref={containerRef} className="w-full bg-white">
      {/* ─── 1-BO'LIM: SUPER PROMTLAR ─── */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-20 border-t border-gray-100">
        <div className="mb-12">
          <h3 className="section-title">Super Promtlar</h3>
          <p className="section-subtitle mt-2">Top AI Prompts</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {superPrompts.map((p, i) => (
            <div
              key={`sp-${i}`}
              style={{ opacity: 1, transform: "none" }}
              className={`dark-glass-panel rounded-2xl p-6 flex flex-col justify-between min-h-[280px] hover:scale-[1.02] transition-transform duration-300`}
            >
              <div>
                <span className="text-3xl mb-4 block">{p.icon}</span>
                <h4 className="text-white font-bold text-lg mb-2">{p.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {p.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-red-400 text-xs font-bold uppercase tracking-wide">
                  {p.result}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── 2-BO'LIM: GEM BOTLAR ─── */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-20 border-t border-gray-100">
        <div className="mb-12">
          <h3 className="section-title">Gem Botlar</h3>
          <p className="section-subtitle mt-2">AI Assistants Collection</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {gemBots.map((bot, i) => (
            <div
              key={`gb-${i}`}
              style={{ opacity: 1, transform: "none" }}
              className="dark-glass-panel rounded-2xl p-6 flex flex-col justify-between min-h-[260px]"
            >
              <div>
                <span className="text-3xl mb-4 block">{bot.icon}</span>
                <h4 className="text-white font-bold text-lg mb-2">{bot.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {bot.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10">
                <span className="text-[10px] bg-white/5 text-white/60 px-3 py-1 rounded-full uppercase tracking-widest font-medium border border-white/10">
                  {bot.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── 3-BO'LIM: AI MULTFILMLAR ─── */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-20 border-t border-gray-100">
        <div className="mb-12">
          <h3 className="section-title">AI Multfilmlar</h3>
          <p className="section-subtitle mt-2">YouTube Collection</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {youtubeVideos.map((vid, i) => (
            <div
              key={`yt-${i}`}
              style={{ opacity: 1, transform: "none" }}
              className="dark-glass-panel rounded-2xl overflow-hidden flex flex-col hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="w-full aspect-video">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${vid.embedId}`}
                  title={vid.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h4 className="text-white font-bold text-lg mb-2">{vid.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{vid.desc}</p>
                </div>
                <a
                  href={vid.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-400 hover:text-red-300 transition-colors mt-2"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  YouTube&apos;da ko&apos;rish
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── 4-BO'LIM: TELEGRAM BOTLAR ─── */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-20 border-t border-gray-100">
        <div className="mb-12">
          <h3 className="section-title">Telegram Botlar</h3>
          <p className="section-subtitle mt-2">Bot Ecosystem</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {telegramBots.map((bot, i) => (
            <div
              key={`tb-${i}`}
              style={{ opacity: 1, transform: "none" }}
              className="dark-glass-panel-light rounded-2xl p-6 relative overflow-hidden hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-semibold text-sm tracking-wide">
                  {bot.title}
                </h4>
                <span
                  className="text-[9px] font-bold tracking-widest px-2 py-0.5 rounded-full border"
                  style={{
                    color: bot.color,
                    borderColor: `${bot.color}50`,
                    backgroundColor: `${bot.color}15`,
                  }}
                >
                  {bot.status}
                </span>
              </div>
              <p className="text-gray-400 text-xs leading-relaxed mb-5">
                {bot.desc}
              </p>
              <div className="flex items-center justify-between">
                <span
                  className="text-xs font-medium tracking-wide"
                  style={{ color: bot.color }}
                >
                  {bot.handle}
                </span>
                <div
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{
                    backgroundColor: bot.color,
                    boxShadow: `0 0 8px ${bot.color}`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── 5-BO'LIM: START-UP LOYIHALAR ─── */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-20 border-t border-gray-100">
        <div className="mb-12">
          <h3 className="section-title">Start-UP Loyihalar</h3>
          <p className="section-subtitle mt-2">live projects</p>
        </div>
        <div className="space-y-4">
          {startups.map((s, i) => (
            <a
              key={`su-${i}`}
              style={{ opacity: 1, transform: "none" }}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="dark-glass-panel rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group block hover:scale-[1.01] transition-transform duration-300"
            >
              <div>
                <h4 className="text-white font-bold text-base mb-1 group-hover:text-red-400 transition-colors">
                  🚀 {s.name}
                </h4>
                <p className="text-gray-400 text-sm">{s.desc}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
                  {s.status}
                </span>
                <span className="text-white/40 group-hover:text-red-400 transition-colors text-sm">
                  🔗 Saytga o&apos;tish
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>


    </div>
  );
}
