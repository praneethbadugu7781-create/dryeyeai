"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  LogOut,
  RefreshCw,
  CheckCircle,
  XCircle,
  AlertCircle,
  Stethoscope,
} from "lucide-react";
import { fetchDoctors, type Doctor } from "@/lib/api";
import {
  adminLogin,
  clearAdminToken,
  fetchAdminAppointments,
  fetchAdminProfile,
  updateAppointmentStatus,
  getAdminToken,
  type AppointmentRecord,
  type AppointmentStats,
  type AdminDoctor,
} from "@/lib/adminApi";
import { cn } from "@/lib/utils";

const statusStyles = {
  pending: "bg-amber-500/20 text-amber-300 border-amber-500/40",
  confirmed: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
  cancelled: "bg-red-500/20 text-red-300 border-red-500/40",
};

export function DoctorAdminPanel() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [doctor, setDoctor] = useState<AdminDoctor | null>(null);
  const [doctorId, setDoctorId] = useState("");
  const [pin, setPin] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [stats, setStats] = useState<AppointmentStats | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [view, setView] = useState<"loading" | "login" | "dashboard">("loading");

  useEffect(() => {
    fetchDoctors().then(setDoctors).catch(() => {});

    const token = getAdminToken();
    if (!token) {
      setView("login");
      return;
    }

    Promise.all([
      fetchAdminProfile().catch(() => null),
      fetchAdminAppointments().catch(() => null),
    ]).then(([profile, data]) => {
      if (!profile || !data) {
        clearAdminToken();
        setDoctor(null);
        setView("login");
        return;
      }
      setDoctor(profile);
      setAppointments(data.appointments);
      setStats(data.stats);
      setView("dashboard");
    });
  }, []);

  const loadDashboard = async (status?: string) => {
    setLoading(true);
    try {
      const data = await fetchAdminAppointments(status === "all" ? undefined : status);
      setAppointments(data.appointments);
      setStats(data.stats);
      if (data.appointments.length > 0) {
        setDoctor({
          id: data.appointments[0].doctorId,
          name: data.appointments[0].doctorName,
          specialty: "",
          avatar: data.appointments[0].doctorName
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2),
        });
      }
    } catch {
      clearAdminToken();
      setDoctor(null);
      setView("login");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoading(true);
    try {
      const { doctor: d } = await adminLogin(doctorId, pin);
      setDoctor(d);
      setView("dashboard");
      await loadDashboard("all");
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleStatus = async (id: string, status: string) => {
    try {
      await updateAppointmentStatus(id, status);
      await loadDashboard(filter === "all" ? undefined : filter);
    } catch {
      alert("Failed to update status");
    }
  };

  const handleLogout = () => {
    clearAdminToken();
    setDoctor(null);
    setAppointments([]);
    setStats(null);
    setView("login");
  };

  const onFilter = (f: string) => {
    setFilter(f);
    loadDashboard(f === "all" ? undefined : f);
  };

  if (view === "loading") {
    return <p className="text-center text-slate-400 py-12">Loading admin panel...</p>;
  }

  if (view === "login") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md mx-auto glass-strong rounded-3xl p-8 glow-border"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
            <Stethoscope className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Doctor Admin</h2>
            <p className="text-sm text-slate-400">View patient appointment requests</p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-sm text-slate-400 mb-1 block">Select your profile</label>
            <select
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              required
              className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="">Choose doctor...</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm text-slate-400 mb-1 block">Admin PIN</label>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              required
              placeholder="Enter clinic PIN"
              className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
            />
          </div>
          {loginError && <p className="text-red-400 text-sm">{loginError}</p>}
          <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
            {loading ? "Signing in..." : "Access Dashboard"}
          </button>
        </form>
        <p className="text-xs text-slate-500 mt-4 text-center">
          Default PIN: <code className="text-cyan-400">dryeye2024</code> (set ADMIN_PIN in server .env)
        </p>
      </motion.div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-sky-600 flex items-center justify-center font-bold text-void">
            {doctor?.avatar || "DR"}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{doctor?.name || "Doctor Dashboard"}</h2>
            <p className="text-slate-400 text-sm">{doctor?.specialty || "Appointment management"}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => loadDashboard(filter === "all" ? undefined : filter)}
            className="btn-secondary !py-2 !px-4"
          >
            <RefreshCw className={cn("w-4 h-4", loading && "animate-spin")} />
          </button>
          <button type="button" onClick={handleLogout} className="btn-secondary !py-2 !px-4">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total", value: stats.total, color: "text-white" },
            { label: "Pending", value: stats.pending, color: "text-amber-400" },
            { label: "Confirmed", value: stats.confirmed, color: "text-emerald-400" },
            { label: "Cancelled", value: stats.cancelled, color: "text-red-400" },
          ].map((s) => (
            <motion.div key={s.label} className="glass rounded-2xl p-4 text-center">
              <p className={cn("text-3xl font-bold", s.color)}>{s.value}</p>
              <p className="text-xs text-slate-400 mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-2 mb-6">
        {["all", "pending", "confirmed", "cancelled"].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => onFilter(f)}
            className={cn(
              "px-4 py-2 rounded-full text-sm capitalize transition-all",
              filter === f
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                : "bg-white/5 text-slate-400 border border-transparent hover:border-slate-600"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {loading && appointments.length === 0 ? (
        <p className="text-center text-slate-400 py-12">Loading appointments...</p>
      ) : appointments.length === 0 ? (
        <div className="glass-strong rounded-2xl p-12 text-center">
          <AlertCircle className="w-12 h-12 text-slate-500 mx-auto mb-4" />
          <p className="text-slate-400">No appointments yet for your profile.</p>
          <p className="text-sm text-slate-500 mt-2">
            Patient bookings from the website will appear here in real time.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {appointments.map((apt, i) => (
            <motion.div
              key={apt._id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-strong rounded-2xl p-6 glow-border"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1">
                  <span
                    className={cn(
                      "inline-block text-xs font-semibold px-3 py-1 rounded-full border capitalize mb-3",
                      statusStyles[apt.status]
                    )}
                  >
                    {apt.status}
                  </span>
                  <div className="flex flex-wrap gap-4 text-sm text-slate-300 mb-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-cyan-400" /> {apt.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-cyan-400" /> {apt.time}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{apt.symptoms}</p>
                  <p className="text-xs text-slate-500 mt-2">
                    Requested {new Date(apt.createdAt).toLocaleString()}
                  </p>
                </div>
                {apt.status === "pending" && (
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleStatus(apt._id, "confirmed")}
                      className="flex items-center gap-1 px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 text-sm"
                    >
                      <CheckCircle className="w-4 h-4" /> Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatus(apt._id, "cancelled")}
                      className="flex items-center gap-1 px-4 py-2 rounded-xl bg-red-500/20 text-red-300 border border-red-500/40 hover:bg-red-500/30 text-sm"
                    >
                      <XCircle className="w-4 h-4" /> Decline
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
