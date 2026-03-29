"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Footer() {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copyData = async (text: string) => {
    if (typeof navigator !== "undefined") {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedText(text);
        setTimeout(() => setCopiedText(null), 2000);
      } catch {
        // Fallback for older browsers
        const textarea = document.createElement("textarea");
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        setCopiedText(text);
        setTimeout(() => setCopiedText(null), 2000);
      }
    }
  };

  const contactItems = [
    { label: "Telegram", value: "@ergashe_v", href: "https://t.me/ergashe_v" },
    { label: "Phone", value: "+998 99 972 59 30", copyValue: "+998999725930", href: "tel:+998999725930" },
    { label: "Email", value: "bekmurodergas@gmail.com", href: "mailto:bekmurodergas@gmail.com" },
  ];

  return (
    <footer className="w-full bg-black py-16 px-6 border-t border-white/10 flex flex-col items-center relative">
      {/* Toast notification */}
      <AnimatePresence>
        {copiedText && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[9999] flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/20 border border-green-500/30 backdrop-blur-lg"
          >
            <Check className="w-3.5 h-3.5 text-green-400" />
            <span className="text-xs font-mono text-green-300 tracking-wider">Nusxalandi!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row gap-10 max-w-4xl w-full justify-between items-center text-sm font-mono tracking-widest text-gray-500">
        {contactItems.map((item) => (
          <div key={item.value} className="flex items-center gap-3 group">
            <button
              onClick={(e) => {
                e.preventDefault();
                copyData(item.copyValue || item.value);
              }}
              className="p-1.5 rounded hover:bg-white/10 transition-colors"
              title="Nusxa olish"
            >
              {copiedText === (item.copyValue || item.value) ? (
                <Check className="w-4 h-4 text-green-400" />
              ) : (
                <Copy className="w-4 h-4 text-gray-500 group-hover:text-red-400 transition-colors" />
              )}
            </button>
            <a
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="hover:text-white transition-colors duration-300"
            >
              {item.label}: {item.value}
            </a>
          </div>
        ))}
      </div>
      <div className="mt-16 text-[10px] uppercase opacity-20 text-center w-full">
        &copy; 2026 AI ARCHITECT. THE YAGONA TIZIM MASTER PLAN.
      </div>
    </footer>
  );
}
