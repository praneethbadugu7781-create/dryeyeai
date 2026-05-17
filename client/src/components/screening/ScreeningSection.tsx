"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScreeningForm } from "./ScreeningForm";

export function ScreeningSection() {
  return (
    <section id="screening" className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent pointer-events-none" />
      <div className="section-padding relative z-10">
        <SectionHeading
          label="AI Screening"
          title="Start Your Eye Health Assessment"
          description="Answer 9 clinically-informed questions. Our AI engine delivers your personalized risk profile in under 2 minutes."
        />
        <ScreeningForm />
      </div>
    </section>
  );
}
