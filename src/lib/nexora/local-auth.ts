import { cookies } from "next/headers";

export interface LocalSession {
  id: string;
  email: string;
  fullName: string;
  role: "user" | "admin";
}

export const LOCAL_SESSION_COOKIE = "nexora_local_session";

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return Boolean(url && !url.includes("placeholder.supabase.co"));
}

export async function getLocalSession(): Promise<LocalSession | null> {
  if (isSupabaseConfigured()) return null;

  try {
    const cookieStore = await cookies();
    const raw = cookieStore.get(LOCAL_SESSION_COOKIE)?.value;
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LocalSession;
    if (!parsed?.email || !parsed?.role) return null;
    return parsed;
  } catch {
    return null;
  }
}
