"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function AuraCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isClient, setIsClient] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const hydrationTimer = setTimeout(() => setIsClient(true), 0);

    // Detect touch device — hide custom cursor on mobile
    const touchCheck = window.matchMedia("(hover: none) and (pointer: coarse)");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsTouchDevice(touchCheck.matches);
    const handleChange = (e: MediaQueryListEvent) => setIsTouchDevice(e.matches);
    touchCheck.addEventListener("change", handleChange);

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Update global CSS variables for black-on-black text reveal effects
      document.body.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.body.style.setProperty("--mouse-y", `${e.clientY}px`);
    };

    window.addEventListener("mousemove", updateMousePosition);
    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      touchCheck.removeEventListener("change", handleChange);
      clearTimeout(hydrationTimer);
    };
  }, []);

  if (!isClient || isTouchDevice) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none z-[9999]"
      animate={{
        x: mousePosition.x - 250,
        y: mousePosition.y - 250,
      }}
      transition={{ type: "tween", ease: "circOut", duration: 0.1 }}
      style={{
        background: "radial-gradient(circle, rgba(255,26,26,0.15) 0%, rgba(255,26,26,0.05) 40%, rgba(0,0,0,0) 70%)",
        mixBlendMode: "screen",
      }}
    >
      {/* Core glowing dot */}
      <div className="absolute top-1/2 left-1/2 w-[6px] h-[6px] -mt-[3px] -ml-[3px] bg-red-400 rounded-full shadow-[0_0_15px_#ff1a1a]" />
    </motion.div>
  );
}
