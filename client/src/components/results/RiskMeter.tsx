"use client";

import { motion } from "framer-motion";
import { cn, formatRiskLevel } from "@/lib/utils";

type Props = {
  riskScore: number;
  riskLevel: string;
  eyeHealthScore: number;
  confidence: number;
};

const levelColors: Record<string, string> = {
  low: "from-emerald-400 to-cyan-400",
  moderate: "from-amber-400 to-orange-400",
  high: "from-red-400 to-rose-500",
};

export function RiskMeter({ riskScore, riskLevel, eyeHealthScore, confidence }: Props) {
  const circumference = 2 * Math.PI * 88;
  const offset = circumference - (riskScore / 100) * circumference;
  const gradient = levelColors[riskLevel] || levelColors.moderate;

  return (
    <div className="flex flex-col lg:flex-row items-center gap-10">
      <div className="relative w-56 h-56">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="88" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" />
          <motion.circle
            cx="100"
            cy="100"
            r="88"
            fill="none"
            stroke="url(#risk-gradient)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.8, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="risk-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
          </defs>
        </svg>
        <motion.div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-4xl font-bold text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {riskScore}%
          </motion.span>
          <span className={cn("text-sm font-medium mt-1", `bg-gradient-to-r ${gradient} bg-clip-text text-transparent`)}>
            {formatRiskLevel(riskLevel)}
          </span>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-4 flex-1 w-full max-w-md">
        {[
          { label: "Eye Health Score", value: eyeHealthScore, suffix: "/100" },
          { label: "AI Confidence", value: confidence, suffix: "%" },
        ].map((item) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass rounded-2xl p-5 text-center"
          >
            <p className="text-3xl font-bold text-cyan-400">
              {item.value}
              <span className="text-lg text-slate-500">{item.suffix}</span>
            </p>
            <p className="text-sm text-slate-400 mt-1">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
