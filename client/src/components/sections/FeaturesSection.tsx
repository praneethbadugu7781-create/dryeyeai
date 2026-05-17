"use client";

import { motion } from "framer-motion";
import {
  Brain,
  ClipboardList,
  Lightbulb,
  Calendar,
  LineChart,
  FileText,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

const features = [
  {
    icon: Brain,
    title: "AI Risk Analysis",
    desc: "Multi-factor scoring engine analyzes lifestyle and symptoms for accurate risk stratification.",
  },
  {
    icon: ClipboardList,
    title: "Smart Symptom Screening",
    desc: "Clinical-style questionnaire covering screen time, sleep, redness, and environmental triggers.",
  },
  {
    icon: Lightbulb,
    title: "Personalized Recommendations",
    desc: "Actionable guidance tailored to your digital habits, hydration, and symptom profile.",
  },
  {
    icon: Calendar,
    title: "Appointment Requests",
    desc: "Book with verified ophthalmologists when your risk profile warrants professional evaluation.",
  },
  {
    icon: LineChart,
    title: "Lifestyle Tracking",
    desc: "Correlates screen exposure, sleep, and environmental factors with ocular surface health.",
  },
  {
    icon: FileText,
    title: "Eye Health Reports",
    desc: "Premium downloadable reports with confidence scores, insights, and precaution plans.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="relative bg-card-glow">
      <div className="section-padding">
        <SectionHeading
          label="Capabilities"
          title="Enterprise-Grade Eye Intelligence"
          description="Every feature designed for clinical credibility and consumer-grade experience."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <GlassCard key={f.title} delay={i * 0.08} className="group">
              <motion.div
                whileHover={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.5 }}
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/30 to-sky-600/20 flex items-center justify-center mb-5 group-hover:shadow-neon-sm transition-shadow"
              >
                <f.icon className="w-7 h-7 text-cyan-400" />
              </motion.div>
              <h3 className="text-xl font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-slate-400 leading-relaxed">{f.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
