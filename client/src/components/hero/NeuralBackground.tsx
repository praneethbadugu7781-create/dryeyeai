"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function NeuralBackground() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;
    const nodes = svgRef.current.querySelectorAll(".neural-node");
    gsap.to(nodes, {
      opacity: 0.9,
      duration: 2,
      stagger: 0.05,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  const lines = Array.from({ length: 24 }, (_, i) => ({
    x1: 50 + Math.cos((i / 24) * Math.PI * 2) * 35,
    y1: 50 + Math.sin((i / 24) * Math.PI * 2) * 35,
    x2: 50 + Math.cos(((i + 8) / 24) * Math.PI * 2) * 42,
    y2: 50 + Math.sin(((i + 8) / 24) * Math.PI * 2) * 42,
  }));

  return (
    <svg
      ref={svgRef}
      className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="neural-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
      </defs>
      {lines.map((l, i) => (
        <line
          key={i}
          x1={l.x1}
          y1={l.y1}
          x2={l.x2}
          y2={l.y2}
          stroke="url(#neural-glow)"
          strokeWidth="0.15"
          opacity="0.4"
        />
      ))}
      {Array.from({ length: 16 }).map((_, i) => (
        <circle
          key={i}
          className="neural-node"
          cx={50 + Math.cos((i / 16) * Math.PI * 2) * 38}
          cy={50 + Math.sin((i / 16) * Math.PI * 2) * 38}
          r="0.8"
          fill="#22d3ee"
          opacity="0.3"
        />
      ))}
    </svg>
  );
}
