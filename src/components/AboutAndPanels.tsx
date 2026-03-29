"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PromptWorks from "./PromptWorks";

export default function AboutAndPanels() {
  const sectionRef = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [showPromptWorks, setShowPromptWorks] = useState(false);
  const [showWaitMsg, setShowWaitMsg] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".about-animate", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleArchitect = () => {
    setShowWaitMsg(true);
    setTimeout(() => setShowWaitMsg(false), 3000);
  };

  // Hotfix: Avtomatik Skroll
  useEffect(() => {
    if (showPromptWorks && panelRef.current) {
      setTimeout(() => {
        panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 400); // framer-motion ochilishi uchun ozgina kutish
    }
  }, [showPromptWorks]);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative w-full min-h-screen py-20 md:py-32 px-4 md:px-8 flex flex-col items-center overflow-hidden"
        style={{ background: "linear-gradient(180deg, #ffffff 0%, #f0f0f0 40%, #e0e0e0 70%, #cccccc 100%)" }}
      >
        {/* Full Page Background RGB Show */}
        <div className={`fixed inset-0 z-0 pointer-events-none transition-opacity duration-1000 mix-blend-multiply ${isPlayingMusic ? "opacity-100" : "opacity-0"}`}>
          <div className="absolute inset-[-50%] bg-gradient-to-tr from-red-600 via-green-500 via-blue-600 to-purple-600 blur-[150px] opacity-30 animate-[spin_8s_linear_infinite]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-500/10 to-transparent animate-pulse delay-75" />
        </div>

        {/* Wait message toast */}
        <AnimatePresence>
          {showWaitMsg && (
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="fixed top-8 left-1/2 -translate-x-1/2 z-50 dark-glass-panel rounded-full px-6 py-3 text-white text-sm font-medium shadow-2xl"
            >
              🕐 Tez orada yuklanadi...
            </motion.div>
          )}
        </AnimatePresence>

        <div className="max-w-6xl w-full relative z-10">
          {/* Title */}
          <div className="about-animate mb-16">
            <h2 className="section-title">Men haqimda</h2>
            <p className="section-subtitle mt-2">About Me</p>
          </div>

          {/* Main layout: Left (Photo + Info) | Right (2 Panels) */}
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 w-full items-start">
            {/* LEFT: Photo + Professional Info + Contact */}
            <div className="about-animate w-full lg:w-[40%] flex flex-col items-center lg:items-start space-y-8">
              {/* Photo */}
              <div 
                className="relative w-72 h-72 md:w-96 md:h-96 rounded-2xl shadow-lg group cursor-pointer z-10"
                onMouseEnter={() => {
                  if (audioRef.current) {
                    audioRef.current.currentTime = 47;
                    audioRef.current.volume = 0.5;
                    audioRef.current.play().then(() => setIsPlayingMusic(true)).catch(e => console.log("Audio play allowed only after user interaction:", e));
                  }
                }}
                onMouseLeave={() => {
                  if (audioRef.current) {
                    audioRef.current.pause();
                    setIsPlayingMusic(false);
                  }
                }}
              >
                {/* Audio element for bombastic song */}
                <audio ref={audioRef} src="/audio/bombastic.mp3" preload="auto" />

                {/* RGB Music Aura Show */}
                <div className={`absolute -inset-4 rounded-full bg-gradient-to-r from-red-500 via-blue-500 via-green-500 to-purple-600 blur-2xl transition-opacity duration-300 pointer-events-none ${isPlayingMusic ? "opacity-100 animate-[spin_3s_linear_infinite]" : "opacity-0"}`} />
                <div className={`absolute -inset-1 rounded-3xl bg-gradient-to-tr from-yellow-400 via-red-500 to-pink-500 blur-lg transition-opacity duration-300 pointer-events-none ${isPlayingMusic ? "opacity-70 animate-pulse" : "opacity-0"}`} />

                {/* Inner Image Container */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden bg-black z-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/bekmurod-ergashev.jpg"
                    alt="Bekmurod Ergashev"
                    className="w-full h-full object-cover object-[center_30%] scale-[1.2] grayscale hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-red-500/50 transition-colors duration-500 pointer-events-none" />
                </div>
              </div>

              {/* Name & Title */}
              <div className="text-center lg:text-left">
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-black">
                  Ergashev Bekmurod
                </h3>
                <p className="text-sm text-red-500 font-semibold tracking-wide mt-1">
                  Professional AI Mutaxassis
                </p>
                <p className="text-sm text-black/50 font-medium tracking-wide">
                  va Arxitektor
                </p>
              </div>

              {/* Profile Description */}
              <div className="w-full dark-glass-panel rounded-2xl p-5">
                <h4 className="text-white/40 text-[11px] uppercase tracking-widest font-medium border-b border-white/10 pb-2 mb-3">
                  Profil
                </h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Arxitektura va sun&apos;iy intellekt sohasida professional mutaxassis. AI yordamida loyihalashtirish, prompt injiniringi va zamonaviy texnologiyalarni arxitekturaga tadbiq etish bo&apos;yicha tajribaga egaman.
                </p>
              </div>

              {/* Contact Card */}
              <div className="w-full dark-glass-panel rounded-2xl p-5 space-y-3">
                <h4 className="text-white/40 text-[11px] uppercase tracking-widest font-medium border-b border-white/10 pb-2">
                  Aloqa
                </h4>
                <div className="space-y-2 text-sm text-gray-300">
                  <p>
                    <span className="text-red-400 font-medium">Tel:</span>{" "}
                    +99899 972 59 30
                  </p>
                  <p>
                    <span className="text-red-400 font-medium">Email:</span>{" "}
                    bekmurodergas@gmail.com
                  </p>
                  <p>
                    <span className="text-red-400 font-medium">Manzil:</span>{" "}
                    Toshkent shahar
                  </p>
                </div>
              </div>

              {/* Education */}
              <div className="w-full dark-glass-panel rounded-2xl p-5 space-y-3">
                <h4 className="text-white/40 text-[11px] uppercase tracking-widest font-medium border-b border-white/10 pb-2">
                  Ta&apos;lim
                </h4>
                <div className="space-y-4 text-sm text-gray-300">
                  <div>
                    <h5 className="text-white font-semibold">Master of Design</h5>
                    <p className="text-xs text-red-400 mt-0.5 tracking-wide">
                      ART DECO STUDY
                    </p>
                  </div>
                  <div>
                    <h5 className="text-white font-semibold">Bachelor of Design</h5>
                    <p className="text-xs text-red-400 mt-0.5 tracking-wide">
                      University of Architecture
                    </p>
                    <p className="text-xs text-gray-500">2019 – 2023</p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: 2 Panels side by side */}
            <div className="about-animate w-full lg:w-[60%] grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Panel 1: Prompt Injiner */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setShowPromptWorks(!showPromptWorks)}
                className="group relative w-full aspect-[3/4] rounded-3xl dark-glass-panel flex flex-col justify-end p-8 text-left overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                <div className="relative z-10 text-white">
                  <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-6">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
                    Prompt Injiner
                  </h2>
                  <p className="text-white/50 text-sm leading-relaxed">
                    AI generation, super promtlar, gem botlar va multfilmlar
                  </p>
                  <div className="mt-6 text-xs text-red-400 font-medium uppercase tracking-widest flex items-center gap-2">
                    <span>{showPromptWorks ? "Yopish ✕" : "Ko'rish →"}</span>
                  </div>
                </div>
              </motion.button>

              {/* Panel 2: Arxitektor */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleArchitect}
                className="group relative w-full aspect-[3/4] rounded-3xl dark-glass-panel flex flex-col justify-end p-8 text-left overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                <div className="relative z-10 text-white">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                    <span className="text-2xl">🏛</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
                    Arxitektor
                  </h2>
                  <p className="text-white/50 text-sm leading-relaxed">
                    Arxitektura dizayn, 3D render va interer loyihalar
                  </p>
                  <div className="mt-6 text-xs text-white/30 font-medium uppercase tracking-widest flex items-center gap-2">
                    <span>🕐 Tez orada</span>
                  </div>
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* Prompt Injiner — ochiladigan bo'limlar */}
      <AnimatePresence>
        {showPromptWorks && (
          <motion.div
            ref={panelRef}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden bg-white w-full"
          >
            <PromptWorks />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
