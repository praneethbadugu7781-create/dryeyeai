# Generate ScreeningForm with correct JSX tags
CLOSE_DIV = "</div>"
CLOSE_MOTION = "</motion.div>"

parts = []
parts.append('"use client";\n\nimport { useState } from "react";\nimport { useRouter } from "next/navigation";\nimport { motion, AnimatePresence } from "framer-motion";\nimport { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";\nimport type { ScreeningAnswers } from "@/lib/riskEngine";\nimport { calculateRisk } from "@/lib/riskEngine";\nimport { submitScreening } from "@/lib/api";\nimport { cn } from "@/lib/utils";\n')
# ... truncated - use simpler approach

jsx = """
  return (
    <div className="max-w-2xl mx-auto">
      <motion.div className="mb-8">
        <motion.div className="flex justify-between text-sm text-slate-400 mb-2">
          <span>Question {step + 1} of {questions.length}</span>
          <span>{Math.round(progress)}%</span>
        REPLACE1
        <motion.div className="h-2 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-400 to-sky-500"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        REPLACE2
      REPLACE3
"""

jsx = jsx.replace("REPLACE1", CLOSE_DIV)
jsx = jsx.replace("REPLACE2", CLOSE_DIV)
jsx = jsx.replace("REPLACE3", CLOSE_DIV)

print(jsx)
