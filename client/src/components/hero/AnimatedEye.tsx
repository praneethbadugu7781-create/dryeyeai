"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export function AnimatedEye() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 150);
    }, 4000);
    return () => clearInterval(blinkInterval);
  }, []);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      setPupil({
        x: Math.max(-12, Math.min(12, dx * 24)),
        y: Math.max(-10, Math.min(10, dy * 20)),
      });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div ref={containerRef} className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] mx-auto">
      <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-[80px] animate-pulse-glow" />
      <div className="absolute inset-4 rounded-full bg-cyan-400/10 blur-[40px]" />

      <motion.div
        className="relative w-full h-full"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_0_60px_rgba(34,211,238,0.4)]">
          <defs>
            <radialGradient id="sclera" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </radialGradient>
            <radialGradient id="iris" cx="45%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="40%" stopColor="#0891b2" />
              <stop offset="100%" stopColor="#0e7490" />
            </radialGradient>
            <filter id="eye-shadow">
              <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#000" floodOpacity="0.3" />
            </filter>
          </defs>

          <ellipse cx="100" cy="100" rx="85" ry="75" fill="url(#sclera)" filter="url(#eye-shadow)" />

          <motion.g
            animate={{ scaleY: blinking ? 0.06 : 1 }}
            transition={{ duration: 0.12 }}
            style={{ transformOrigin: "100px 100px" }}
          >
            <circle cx="100" cy="100" r="42" fill="url(#iris)" />
            <circle cx="100" cy="100" r="38" fill="none" stroke="#0e7490" strokeWidth="0.5" opacity="0.5" />
            {Array.from({ length: 12 }).map((_, i) => (
              <line
                key={i}
                x1="100"
                y1="100"
                x2={100 + Math.cos((i / 12) * Math.PI * 2) * 36}
                y2={100 + Math.sin((i / 12) * Math.PI * 2) * 36}
                stroke="#155e75"
                strokeWidth="0.8"
                opacity="0.4"
              />
            ))}
            <motion.circle
              cx={100 + pupil.x}
              cy={100 + pupil.y}
              r="16"
              fill="#0f172a"
              transition={{ type: "spring", stiffness: 120, damping: 15 }}
            />
            <circle cx={108 + pupil.x * 0.3} cy={92 + pupil.y * 0.3} r="5" fill="white" opacity="0.9" />
            <circle cx={95 + pupil.x * 0.2} cy={105 + pupil.y * 0.2} r="2" fill="white" opacity="0.5" />
          </motion.g>

          <ellipse
            cx="100"
            cy="55"
            rx="70"
            ry="25"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="3"
            opacity="0.3"
          />

          <motion.ellipse
            cx="100"
            cy={blinking ? 100 : 48}
            rx="75"
            ry={blinking ? 40 : 18}
            fill="#030712"
            opacity="0.95"
            transition={{ duration: 0.12 }}
          />
          <motion.ellipse
            cx="100"
            cy={blinking ? 100 : 152}
            rx="75"
            ry={blinking ? 40 : 18}
            fill="#030712"
            opacity="0.95"
            transition={{ duration: 0.12 }}
          />
        </svg>
      </motion.div>

      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-cyan-400/60"
            style={{
              left: `${20 + i * 10}%`,
              top: `${15 + (i % 3) * 25}%`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{ duration: 2 + i * 0.3, repeat: Infinity }}
          />
        ))}
      </div>
    </div>
  );
}
