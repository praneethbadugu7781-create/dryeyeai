"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Download, Share2, Monitor, Moon, AlertTriangle, CheckCircle2 } from "lucide-react";
import { RiskMeter } from "./RiskMeter";
import { GlassCard } from "@/components/ui/GlassCard";
import type { RiskResult, ScreeningAnswers } from "@/lib/riskEngine";
import { formatRiskLevel } from "@/lib/utils";

type Report = RiskResult & {
  id?: string;
  answers?: ScreeningAnswers;
};

export function ResultsDashboard() {
  const [report, setReport] = useState<Report | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("dryeye-report");
    if (raw) setReport(JSON.parse(raw));
  }, []);

  if (!report) {
    return (
      <div className="section-padding text-center">
        <p className="text-slate-400 mb-6">No screening data found.</p>
        <Link href="/#screening" className="btn-primary">
          Start Screening
        </Link>
      </div>
    );
  }

  const handleDownload = () => {
    const text = [
      "DryEye AI Health Report",
      `Risk: ${report.riskScore}% (${formatRiskLevel(report.riskLevel)})`,
      `Eye Health Score: ${report.eyeHealthScore}/100`,
      `AI Confidence: ${report.confidence}%`,
      "",
      "Insights:",
      ...report.insights.map((i) => `- ${i}`),
      "",
      "Recommendations:",
      ...report.recommendations.map((r) => `- ${r}`),
    ].join("\n");
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "dryeye-ai-report.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    const shareData = {
      title: "DryEye AI Report",
      text: `My dry eye risk score: ${report.riskScore}% (${formatRiskLevel(report.riskLevel)})`,
      url: window.location.href,
    };
    if (navigator.share) await navigator.share(shareData);
    else await navigator.clipboard.writeText(shareData.text);
  };

  return (
    <div className="section-padding pt-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <span className="text-cyan-400 text-sm font-semibold tracking-widest uppercase">
          AI Health Report
        </span>
        <h1 className="font-display text-4xl font-bold text-gradient mt-2">
          Your Eye Health Analysis
        </h1>
      </motion.div>

      <GlassCard className="mb-8 !p-10">
        <RiskMeter
          riskScore={report.riskScore}
          riskLevel={report.riskLevel}
          eyeHealthScore={report.eyeHealthScore}
          confidence={report.confidence}
        />
      </GlassCard>

      <div className="flex flex-wrap gap-4 justify-center mb-12">
        <button type="button" onClick={handleDownload} className="btn-secondary">
          <Download className="w-4 h-4" /> Download Report
        </button>
        <button type="button" onClick={handleShare} className="btn-secondary">
          <Share2 className="w-4 h-4" /> Share Report
        </button>
        <Link href="/appointment" className="btn-primary">
          Book Doctor Visit
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <GlassCard>
          <div className="flex items-center gap-3 mb-4">
            <Monitor className="w-6 h-6 text-cyan-400" />
            <h3 className="font-semibold text-white">Screen-Time Analysis</h3>
          </div>
          <p className="text-slate-400 leading-relaxed">{report.screenTimeAnalysis}</p>
        </GlassCard>
        <GlassCard>
          <div className="flex items-center gap-3 mb-4">
            <Moon className="w-6 h-6 text-cyan-400" />
            <h3 className="font-semibold text-white">Sleep Impact</h3>
          </div>
          <p className="text-slate-400 leading-relaxed">{report.sleepImpactAnalysis}</p>
        </GlassCard>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <GlassCard>
          <h3 className="flex items-center gap-2 font-semibold text-white mb-4">
            <CheckCircle2 className="w-5 h-5 text-cyan-400" /> AI Insights
          </h3>
          <ul className="space-y-3">
            {report.insights.map((item) => (
              <li key={item} className="text-slate-400 text-sm flex gap-2">
                <span className="text-cyan-500">•</span> {item}
              </li>
            ))}
          </ul>
        </GlassCard>
        <GlassCard>
          <h3 className="flex items-center gap-2 font-semibold text-white mb-4">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Recommendations
          </h3>
          <ul className="space-y-3">
            {report.recommendations.map((item) => (
              <li key={item} className="text-slate-400 text-sm flex gap-2">
                <span className="text-emerald-500">•</span> {item}
              </li>
            ))}
          </ul>
        </GlassCard>
        <GlassCard>
          <h3 className="flex items-center gap-2 font-semibold text-white mb-4">
            <AlertTriangle className="w-5 h-5 text-amber-400" /> Precautions
          </h3>
          <ul className="space-y-3">
            {report.precautions.map((item) => (
              <li key={item} className="text-slate-400 text-sm flex gap-2">
                <span className="text-amber-500">•</span> {item}
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>

      <motion.div
        className="mt-8 h-32 rounded-2xl glass flex items-end gap-2 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {[40, 65, 55, 80, 70, report.riskScore, 85, 60].map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t-md"
            initial={{ height: 0 }}
            animate={{ height: `${h}%` }}
            transition={{ delay: 0.9 + i * 0.05, duration: 0.6 }}
          />
        ))}
      </motion.div>
    </div>
  );
}
