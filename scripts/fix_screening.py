content = r'''"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import type { ScreeningAnswers } from "@/lib/riskEngine";
import { calculateRisk } from "@/lib/riskEngine";
import { submitScreening } from "@/lib/api";
import { cn } from "@/lib/utils";

type Question = {
  id: keyof ScreeningAnswers;
  title: string;
  subtitle?: string;
  options: { value: string; label: string }[];
};

const questions: Question[] = [
  { id: "screenTime", title: "Daily screen time", subtitle: "Including phones, laptops, and tablets", options: [{ value: "low", label: "Under 4 hours" }, { value: "medium", label: "4–8 hours" }, { value: "high", label: "8–12 hours" }, { value: "extreme", label: "12+ hours" }] },
  { id: "sleep", title: "Average sleep duration", options: [{ value: "good", label: "7–9 hours" }, { value: "fair", label: "6–7 hours" }, { value: "poor", label: "5–6 hours" }, { value: "veryPoor", label: "Under 5 hours" }] },
  { id: "burning", title: "Burning sensation", options: [{ value: "never", label: "Never" }, { value: "rarely", label: "Rarely" }, { value: "sometimes", label: "Sometimes" }, { value: "often", label: "Often" }, { value: "always", label: "Always" }] },
  { id: "redness", title: "Eye redness", options: [{ value: "never", label: "Never" }, { value: "rarely", label: "Rarely" }, { value: "sometimes", label: "Sometimes" }, { value: "often", label: "Often" }, { value: "always", label: "Always" }] },
  { id: "contactLenses", title: "Contact lens usage", options: [{ value: "no", label: "No" }, { value: "occasionally", label: "Occasionally" }, { value: "daily", label: "Daily" }] },
  { id: "acExposure", title: "Air conditioning exposure", options: [{ value: "low", label: "Low" }, { value: "medium", label: "Moderate" }, { value: "high", label: "High (8+ hrs/day)" }] },
  { id: "blurredVision", title: "Blurred vision frequency", options: [{ value: "never", label: "Never" }, { value: "rarely", label: "Rarely" }, { value: "sometimes", label: "Sometimes" }, { value: "often", label: "Often" }, { value: "always", label: "Always" }] },
  { id: "waterIntake", title: "Daily water intake", options: [{ value: "high", label: "2L+" }, { value: "medium", label: "1–2L" }, { value: "low", label: "Under 1L" }, { value: "veryLow", label: "Minimal" }] },
  { id: "blinkAwareness", title: "Blink frequency awareness", subtitle: "Do you notice reduced blinking during screen use?", options: [{ value: "good", label: "Blink regularly" }, { value: "fair", label: "Sometimes forget" }, { value: "poor", label: "Rarely blink fully" }] },
];

const defaultAnswers: ScreeningAnswers = {
  screenTime: "", sleep: "", burning: "", redness: "", contactLenses: "",
  acExposure: "", blurredVision: "", waterIntake: "", blinkAwareness: "",
};

export function ScreeningForm() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<ScreeningAnswers>(defaultAnswers);
  const [loading, setLoading] = useState(false);
  const current = questions[step];
  const progress = ((step + 1) / questions.length) * 100;
  const canNext = answers[current.id] !== "";

  const handleSelect = (value: string) => {
    setAnswers((prev) => ({ ...prev, [current.id]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    const result = calculateRisk(answers);
    try {
      const saved = await submitScreening(answers);
      sessionStorage.setItem("dryeye-report", JSON.stringify({ ...saved, answers, id: saved.id }));
    } catch {
      sessionStorage.setItem("dryeye-report", JSON.stringify({ ...result, answers, id: `local_${Date.now()}` }));
    }
    router.push("/results");
  };

  const next = () => {
    if (step < questions.length - 1) setStep((s) => s + 1);
    else handleSubmit();
  };

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div className="mb-8">
        <motion.div className="flex justify-between text-sm text-slate-400 mb-2">
          <span>Question {step + 1} of {questions.length}</span>
          <span>{Math.round(progress)}%</span>
        </motion.div>
        <motion.div className="h-2 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-400 to-sky-500"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </motion.div>
      </motion.div>
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.35 }}
          className="glass-strong rounded-3xl p-8 glow-border"
        >
          <h3 className="text-2xl font-semibold text-white mb-1">{current.title}</h3>
          {current.subtitle && <p className="text-slate-400 mb-6">{current.subtitle}</p>}
          <motion.div className="grid gap-3 mt-6">
            {current.options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleSelect(opt.value)}
                className={cn(
                  "text-left px-5 py-4 rounded-xl border transition-all duration-300",
                  answers[current.id] === opt.value
                    ? "border-cyan-400 bg-cyan-500/15 shadow-neon-sm text-white"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-500/30"
                )}
              >
                {opt.label}
              </button>
            ))}
          </motion.div>
        </motion.div>
      </AnimatePresence>
      <motion.div className="flex justify-between mt-8">
        <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="btn-secondary !py-3 !px-6 disabled:opacity-40">
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <button type="button" onClick={next} disabled={!canNext || loading} className="btn-primary !py-3 !px-6 disabled:opacity-50">
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : step === questions.length - 1 ? "Analyze with AI" : <>Next <ChevronRight className="w-4 h-4" /></>}
        </button>
      </motion.div>
    </motion.div>
  );
}
'''

# Fix: use div for static wrappers
content = content.replace('<motion.div className="mb-8">', '<div className="mb-8">', 1)
content = content.replace('        </motion.div>\n        <motion.div className="h-2', '        </div>\n        <motion.div className="h-2', 1)
content = content.replace('          />\n        </motion.div>\n      </motion.div>', '          />\n        </motion.div>\n      </div>', 1)
content = content.replace('<motion.div className="grid gap-3 mt-6">', '<div className="grid gap-3 mt-6">', 1)
content = content.replace('            ))}\n          </motion.div>\n        </motion.div>', '            ))}\n          </div>\n        </motion.div>', 1)
content = content.replace('<motion.div className="flex justify-between mt-8">', '<motion.div className="flex justify-between mt-8">'.replace('motion.', ''), 1)
content = content.replace('      </motion.div>\n    </motion.div>\n  );', '      </motion.div>\n    </motion.div>\n  );'.replace('motion.', ''), 1)

# manual final fixes
content = content.replace('<motion.div className="flex justify-between mt-8">', '<div className="flex justify-between mt-8">')
content = content.replace('      </motion.div>\n    </motion.div>\n  );', '      </div>\n    </div>\n  );')

open(r'c:\dryeye\client\src\components\screening\ScreeningForm.tsx', 'w', encoding='utf-8').write(content)
