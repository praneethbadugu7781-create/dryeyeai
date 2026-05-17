"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Sparkles, Activity, Shield } from "lucide-react";
import { AnimatedEye } from "./AnimatedEye";
import { NeuralBackground } from "./NeuralBackground";
import { ParticleField } from "@/components/ui/ParticleField";

const floatCards = [
  { icon: Activity, label: "Blink Rate", value: "12/min", pos: "top-20 -left-4 lg:left-0" },
  { icon: Shield, label: "Tear Film", value: "Stable", pos: "top-32 -right-4 lg:right-0" },
  { icon: Sparkles, label: "AI Confidence", value: "94%", pos: "bottom-24 left-4" },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".hero-scan-line", {
        scaleX: 0,
        duration: 1.5,
        delay: 0.8,
        ease: "power3.out",
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      <div className="absolute inset-0 bg-hero-glow" />
      <ParticleField count={50} />
      <NeuralBackground />

      <motion.div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px]"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <motion.div className="section-padding relative z-10 w-full">
        <motion.div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-cyan-500/30 mb-6"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-cyan-200">Next-Gen Eye Health Intelligence</span>
            </motion.div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] mb-6">
              <span className="text-gradient">AI-Powered Early</span>
              <br />
              <span className="text-white">Dry Eye Detection</span>
            </h1>

            <p className="text-lg text-slate-400 max-w-xl mb-8 leading-relaxed">
              Protect your vision with intelligent eye health screening powered by lifestyle
              analysis and digital habit tracking.
            </p>

            <motion.div className="flex flex-wrap gap-4 mb-10">
              <Link href="#screening" className="btn-primary group">
                Start Screening
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="#about" className="btn-secondary">
                Learn More
              </Link>
            </motion.div>

            <motion.div
              className="relative h-1 max-w-md rounded-full bg-white/10 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <div className="hero-scan-line absolute inset-y-0 left-0 right-0 origin-left bg-gradient-to-r from-transparent via-cyan-400 to-transparent h-full" />
            </motion.div>
            <p className="text-xs text-slate-500 mt-2 font-mono tracking-wider">OCULAR SCAN • READY</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="absolute inset-0 border border-cyan-500/20 rounded-3xl rotate-3 scale-95" />
            <div className="absolute inset-0 border border-cyan-500/10 rounded-3xl -rotate-2 scale-[0.98]" />
            <div className="relative glass-strong rounded-3xl p-8 glow-border">
              <AnimatedEye />
              {floatCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.15 }}
                  className={`absolute ${card.pos} glass rounded-xl px-4 py-3 flex items-center gap-3 shadow-neon-sm animate-float`}
                  style={{ animationDelay: `${i * 0.5}s` }}
                >
                  <card.icon className="w-5 h-5 text-cyan-400" />
                  <div>
                    <p className="text-xs text-slate-400">{card.label}</p>
                    <p className="text-sm font-semibold text-white">{card.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
