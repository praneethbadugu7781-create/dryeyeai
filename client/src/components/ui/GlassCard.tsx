"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
};

export function GlassCard({ children, className, delay = 0, hover = true }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay }}
      whileHover={hover ? { y: -6, scale: 1.01 } : undefined}
      className={cn(
        "glow-border rounded-2xl glass-strong p-6 shadow-glass transition-shadow duration-500 hover:shadow-neon-sm",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
