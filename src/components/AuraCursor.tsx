"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function AuraCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement;
      const isClickable =
        target?.tagName?.toLowerCase() === "button" ||
        target?.tagName?.toLowerCase() === "a" ||
        !!target?.closest("button") ||
        !!target?.closest("a") ||
        !!target?.closest(".dark-glass-panel") ||
        !!target?.closest(".dark-glass-panel-light");

      setIsHovering(isClickable);
    };

    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 rounded-full pointer-events-none z-[100]"
      animate={{
        x: mousePosition.x - 120,
        y: mousePosition.y - 120,
        scale: isHovering ? 1.6 : 1,
        opacity: isHovering ? 0.25 : 0.15,
      }}
      transition={{
        type: "spring",
        mass: 0.08,
        stiffness: 180,
        damping: 18,
      }}
      style={{
        width: 240,
        height: 240,
        background:
          "radial-gradient(circle, rgba(255,0,0,0.8) 0%, rgba(255,0,0,0.2) 40%, transparent 65%)",
        filter: "blur(25px)",
      }}
    />
  );
}
