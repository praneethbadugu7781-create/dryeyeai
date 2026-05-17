"use client";

import { motion } from "framer-motion";
import { MessageSquare, Cpu, FileBarChart } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Answer Questions",
    desc: "Complete our intelligent multi-step screening about symptoms, screen habits, and environment.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI Analysis",
    desc: "Our risk engine processes 9+ clinical lifestyle signals with weighted scoring and confidence modeling.",
  },
  {
    icon: FileBarChart,
    step: "03",
    title: "Get Risk Report",
    desc: "Receive a cinematic health dashboard with risk meter, insights, and personalized action plan.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden">
      <div className="section-padding">
        <SectionHeading
          label="Process"
          title="How DryEye AI Works"
          description="Three seamless steps from screening to actionable intelligence."
        />

        <div className="relative max-w-4xl mx-auto">
          <div className="hidden md:block absolute top-24 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
          <motion.div
            className="hidden md:block absolute top-24 left-[16%] h-0.5 bg-cyan-400 origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            style={{ width: "68%" }}
          />

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative text-center"
              >
                <div className="w-20 h-20 mx-auto rounded-2xl glass-strong flex items-center justify-center mb-6 glow-border relative z-10">
                  <s.icon className="w-9 h-9 text-cyan-400" />
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-cyan-500 text-void text-xs font-bold flex items-center justify-center">
                    {s.step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
