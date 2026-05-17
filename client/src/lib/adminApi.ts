const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export type AdminDoctor = {
  id: string;
  name: string;
  specialty: string;
  avatar: string;
};

export type AppointmentRecord = {
  _id: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  symptoms: string;
  status: "pending" | "confirmed" | "cancelled";
  userId?: string;
  createdAt: string;
};

export type AppointmentStats = {
  total: number;
  pending: number;
  confirmed: number;
  cancelled: number;
};

const TOKEN_KEY = "dryeye-admin-token";

export function getAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(TOKEN_KEY);
}

export function setAdminToken(token: string) {
  sessionStorage.setItem(TOKEN_KEY, token);
}

export function clearAdminToken() {
  sessionStorage.removeItem(TOKEN_KEY);
}

async function adminFetch(path: string, options: RequestInit = {}) {
  const token = getAdminToken();
  const res = await fetch(`${API_URL}/admin${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Request failed");
  }
  return res.json();
}

export async function adminLogin(doctorId: string, pin: string) {
  const res = await fetch(`${API_URL}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ doctorId, pin }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Login failed");
  }
  const data = await res.json();
  setAdminToken(data.token);
  return data as { token: string; doctor: AdminDoctor };
}

export async function fetchAdminAppointments(status?: string) {
  const q = status ? `?status=${status}` : "";
  return adminFetch(`/appointments${q}`) as Promise<{
    appointments: AppointmentRecord[];
    stats: AppointmentStats;
  }>;
}

export async function updateAppointmentStatus(id: string, status: string) {
  return adminFetch(`/appointments/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  }) as Promise<AppointmentRecord>;
}

export async function fetchAdminProfile() {
  return adminFetch("/me") as Promise<AdminDoctor & { hospital?: string }>;
}
