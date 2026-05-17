import type { ScreeningAnswers } from "./riskEngine";
import type { RiskResult } from "./riskEngine";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export async function submitScreening(
  answers: ScreeningAnswers,
  userId?: string
): Promise<RiskResult & { id: string; answers: ScreeningAnswers }> {
  const res = await fetch(`${API_URL}/screenings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ answers, userId }),
  });
  if (!res.ok) throw new Error("Failed to submit screening");
  return res.json();
}

export async function sendChatMessage(message: string): Promise<{ reply: string }> {
  const res = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  if (!res.ok) throw new Error("Chat unavailable");
  return res.json();
}

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  rating: number;
  experience: string;
  avatar: string;
};

export async function fetchDoctors(): Promise<Doctor[]> {
  const res = await fetch(`${API_URL}/appointments/doctors`);
  if (!res.ok) throw new Error("Failed to load doctors");
  return res.json();
}

export async function bookAppointment(data: {
  doctorId: string;
  date: string;
  time: string;
  symptoms: string;
  userId?: string;
}) {
  const res = await fetch(`${API_URL}/appointments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Booking failed");
  }
  return res.json();
}
