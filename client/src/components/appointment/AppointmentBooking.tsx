"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, User, CheckCircle } from "lucide-react";
import { bookAppointment, fetchDoctors, type Doctor } from "@/lib/api";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";

const timeSlots = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];

export function AppointmentBooking() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<string>("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDoctors()
      .then(setDoctors)
      .catch(() =>
        setDoctors([
          {
            id: "dr-chen",
            name: "Dr. Sarah Chen",
            specialty: "Cornea & Dry Eye Specialist",
            hospital: "VisionCare Medical Center",
            rating: 4.9,
            experience: "12 years",
            avatar: "SC",
          },
        ])
      );
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (symptoms.length < 10) {
      setError("Please describe symptoms in at least 10 characters.");
      return;
    }
    setLoading(true);
    try {
      await bookAppointment({ doctorId: selectedDoctor, date, time, symptoms });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-lg mx-auto text-center glass-strong rounded-3xl p-12"
      >
        <CheckCircle className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Request Submitted</h2>
        <p className="text-slate-400">
          Your appointment request has been sent. The clinic will confirm within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-8">
      <GlassCard>
        <h3 className="flex items-center gap-2 font-semibold text-white mb-4">
          <User className="w-5 h-5 text-cyan-400" /> Select Doctor
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {doctors.map((doc) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => setSelectedDoctor(doc.id)}
              className={cn(
                "text-left p-4 rounded-xl border transition-all",
                selectedDoctor === doc.id
                  ? "border-cyan-400 bg-cyan-500/10 shadow-neon-sm"
                  : "border-white/10 bg-white/5 hover:border-cyan-500/30"
              )}
            >
              <motion.div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-sky-600 flex items-center justify-center font-bold text-void text-sm">
                  {doc.avatar}
                </div>
                <div>
                  <p className="font-semibold text-white">{doc.name}</p>
                  <p className="text-xs text-slate-400">{doc.specialty}</p>
                  <p className="text-xs text-cyan-400/80 mt-1">★ {doc.rating}</p>
                </div>
              </motion.div>
            </button>
          ))}
        </div>
      </GlassCard>

      <div className="grid md:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="flex items-center gap-2 font-semibold text-white mb-4">
            <Calendar className="w-5 h-5 text-cyan-400" /> Date
          </h3>
          <input
            type="date"
            required
            value={date}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50"
          />
        </GlassCard>
        <GlassCard>
          <h3 className="flex items-center gap-2 font-semibold text-white mb-4">
            <Clock className="w-5 h-5 text-cyan-400" /> Time
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {timeSlots.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setTime(slot)}
                className={cn(
                  "py-2 rounded-lg text-sm border transition-all",
                  time === slot
                    ? "border-cyan-400 bg-cyan-500/15 text-white"
                    : "border-white/10 text-slate-400 hover:border-cyan-500/30"
                )}
              >
                {slot}
              </button>
            ))}
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <h3 className="font-semibold text-white mb-4">Describe Your Symptoms</h3>
        <textarea
          required
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          rows={4}
          placeholder="Burning, redness, screen-related dryness..."
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/50 resize-none"
        />
        {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
      </GlassCard>

      <button
        type="submit"
        disabled={!selectedDoctor || !date || !time || loading}
        className="btn-primary w-full justify-center disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit Appointment Request"}
      </button>
    </form>
  );
}
