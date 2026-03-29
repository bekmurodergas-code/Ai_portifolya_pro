"use client";

import { motion } from "framer-motion";
import { Mail, Send, Phone } from "lucide-react";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 pointer-events-auto">
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.5, duration: 1, ease: "easeOut" }}
        className="dark-glass-panel rounded-full px-2 py-2 flex items-center gap-1 shadow-2xl"
      >
        <a
          href="mailto:bekmurodergas@gmail.com"
          className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-white/10 transition-colors text-white text-xs font-medium"
        >
          <Mail className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Gmail</span>
        </a>
        <div className="w-[1px] h-4 bg-white/15" />
        <a
          href="https://t.me/BekmurodErgashev"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-white/10 transition-colors text-white text-xs font-medium"
        >
          <Send className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Telegram</span>
        </a>
        <div className="w-[1px] h-4 bg-white/15" />
        <a
          href="tel:+998999725930"
          className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-white/10 transition-colors text-white text-xs font-medium"
        >
          <Phone className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Qo&apos;ng&apos;iroq</span>
        </a>
      </motion.div>
    </div>
  );
}
