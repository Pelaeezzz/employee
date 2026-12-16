import { cookies } from "next/headers";
import type { Session, User } from "@/types/user";
import type { Role } from "@/types/role";
import { ROLE_ROUTES } from "@/types/role";

export const SESSION_COOKIE = "employee_session";

export function encodeSession(user: User): string {
  return Buffer.from(JSON.stringify(user), "utf8").toString("base64url");
}

export function decodeSession(value: string | undefined): User | null {
  if (!value) return null;
  try {
    const json = Buffer.from(value, "base64url").toString("utf8");
    const parsed = JSON.parse(json) as User;
    if (!parsed?.email || !parsed?.role || !parsed?.id || !parsed?.name) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<Session | null> {
  const store = await cookies();
  const raw = store.get(SESSION_COOKIE)?.value;
  const user = decodeSession(raw);
  if (!user) return null;
  return { user };
}

export async function getCurrentUser(): Promise<User | null> {
  const session = await getSession();
  return session?.user ?? null;
}

export function routeForRole(role: Role): string {
  return ROLE_ROUTES[role];
}
