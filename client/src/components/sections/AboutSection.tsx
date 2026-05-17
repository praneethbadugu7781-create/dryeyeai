"use client";

import { motion } from "framer-motion";
import { Droplets, Monitor, Wind } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const stats = [
  { value: 344, suffix: "M+", label: "People affected globally" },
  { value: 87, suffix: "%", label: "Linked to screen habits" },
  { value: 3, suffix: "x", label: "Higher risk with poor sleep" },
];

export function AboutSection() {
  return (
    <section id="about" className="relative">
      <div className="section-padding">
        <SectionHeading
          label="The Problem"
          title="Dry Eye Is a Silent Epidemic"
          description="Excessive screen time, air conditioning, and digital lifestyles are damaging tear film stability — often before people seek care."
        />

        <motion.div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <p className="text-slate-400 text-lg leading-relaxed">
              Dry eye disease occurs when your eyes do not produce enough tears or when tears
              evaporate too quickly. Modern environments accelerate this through reduced blinking,
              low humidity, and prolonged near work.
            </p>
            <p className="text-slate-400 text-lg leading-relaxed">
              DryEye AI combines lifestyle signals with symptom intelligence to surface risk early —
              empowering prevention before chronic discomfort sets in.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              {[Monitor, Wind, Droplets].map((Icon, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-3 glass rounded-xl px-4 py-3"
                >
                  <Icon className="w-5 h-5 text-cyan-400" />
                  <span className="text-sm text-slate-300">
                    {["Screen strain", "AC environments", "Tear instability"][i]}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square max-w-md mx-auto"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-dashed border-cyan-500/30"
            />
            <div className="absolute inset-8 rounded-full bg-gradient-to-br from-cyan-500/20 to-transparent flex items-center justify-center">
              <svg viewBox="0 0 200 200" className="w-full h-full opacity-80">
                <circle cx="100" cy="100" r="60" fill="none" stroke="#22d3ee" strokeWidth="1" opacity="0.3" />
                <ellipse cx="100" cy="100" rx="70" ry="40" fill="none" stroke="#38bdf8" strokeWidth="2" />
                <motion.circle
                  cx="100"
                  cy="100"
                  r="8"
                  fill="#22d3ee"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </svg>
            </div>
          </motion.div>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <GlassCard key={stat.label} delay={i * 0.1} className="text-center">
              <p className="text-4xl font-bold text-cyan-400 mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-slate-400">{stat.label}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
