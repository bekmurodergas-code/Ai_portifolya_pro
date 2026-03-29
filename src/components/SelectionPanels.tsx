"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Clock } from "lucide-react";

export default function SelectionPanels() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeWaitMsg, setActiveWaitMsg] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".card-panel", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 1.2,
        ease: "power3.out",
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const scrollToGallery = () => {
    const gallery = document.getElementById("ai-gallery");
    if (gallery) {
      window.scrollTo({ top: gallery.offsetTop, behavior: "smooth" });
    }
  };

  const showWaitMessage = () => {
    setActiveWaitMsg(true);
    setTimeout(() => setActiveWaitMsg(false), 3000);
  };

  return (
    <section ref={containerRef} className="relative w-full min-h-[60vh] flex flex-col items-center justify-center px-4 py-20 z-10">
      
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 relative">
        <AnimatePresence>
          {activeWaitMsg && (
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="absolute -top-24 left-1/2 -translate-x-1/2 px-6 py-3 bg-black text-white text-sm font-medium rounded-full flex items-center gap-2 shadow-2xl glass-panel whitespace-nowrap z-20"
            >
              <Clock className="w-4 h-4 text-red-500" />
              Tez orada yuklanadi...
            </motion.div>
          )}
        </AnimatePresence>

        {/* Panel 1 */}
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={scrollToGallery}
          className="card-panel group relative w-full aspect-[4/3] rounded-3xl dark-glass-panel flex flex-col justify-end p-8 text-left overflow-hidden"
        >
          {/* Subtle hover aura highlight */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 via-red-500/0 to-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          
          <div className="relative z-10 text-white">
            <h2 className="text-3xl font-medium tracking-tight mb-2">Prompt Engineer</h2>
            <p className="text-white/60 text-sm mb-4">AI generation & engineering masterworks</p>
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-md group-hover:bg-white/10 transition-colors">
              <ArrowDown className="w-4 h-4 text-white" />
            </div>
          </div>
        </motion.button>

        {/* Panel 2 */}
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={showWaitMessage}
          className="card-panel group relative w-full aspect-[4/3] rounded-3xl dark-glass-panel flex flex-col justify-end p-8 text-left overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 via-red-500/0 to-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          
          <div className="relative z-10 text-white">
            <h2 className="text-3xl font-medium tracking-tight mb-2">Arxitektor Dizayner</h2>
            <p className="text-white/60 text-sm mb-4">Space and architecture prototypes</p>
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-md group-hover:bg-white/10 transition-colors">
               <Clock className="w-4 h-4 text-white/50" />
            </div>
          </div>
        </motion.button>
      </div>

    </section>
  );
}
