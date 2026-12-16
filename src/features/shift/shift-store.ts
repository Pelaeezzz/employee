export type ShiftState = {
  openedAt: string; // ISO
  scheduledStart: string; // "09:00"
  closedAt?: string;
  notes?: string;
  platosElaborados?: number;
  tiempoPromedioMin?: number;
};

const keyFor = (role: string) => `shift_state_${role}`;

export function loadShift(role: string = "cocinero"): ShiftState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(keyFor(role));
    return raw ? (JSON.parse(raw) as ShiftState) : null;
  } catch {
    return null;
  }
}

export function saveShift(role: string, shift: ShiftState | null) {
  if (typeof window === "undefined") return;
  const key = keyFor(role);
  if (!shift) localStorage.removeItem(key);
  else localStorage.setItem(key, JSON.stringify(shift));
}

export function isLate(openedAtIso: string, scheduled = "09:00") {
  const d = new Date(openedAtIso);
  const [h, m] = scheduled.split(":").map(Number);
  const scheduledDate = new Date(d);
  scheduledDate.setHours(h, m, 0, 0);
  const diffMin = Math.round((d.getTime() - scheduledDate.getTime()) / 60000);
  return { late: diffMin > 5, early: diffMin < -5, diffMin };
}

export function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
