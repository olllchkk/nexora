import { NextResponse } from "next/server";
import {
  isSupabaseConfigured,
  LOCAL_SESSION_COOKIE,
  type LocalSession,
} from "@/lib/nexora/local-auth";

export async function POST(request: Request) {
  if (isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Local auth is disabled when Supabase is configured" },
      { status: 400 }
    );
  }

  const body = (await request.json()) as {
    action?: "register" | "login" | "logout";
    email?: string;
    fullName?: string;
    role?: "user" | "admin";
  };

  if (body.action === "logout") {
    const res = NextResponse.json({ ok: true });
    res.cookies.delete(LOCAL_SESSION_COOKIE);
    return res;
  }

  const email = (body.email || "").trim().toLowerCase();
  if (!email) {
    return NextResponse.json({ error: "Вкажіть email" }, { status: 400 });
  }

  const role: "user" | "admin" =
    body.role === "admin" || email === "admin@nexora.ua" ? "admin" : "user";

  const session: LocalSession = {
    id: `local-${Buffer.from(email).toString("hex").slice(0, 12)}`,
    email,
    fullName: (body.fullName || email.split("@")[0] || "User").trim(),
    role,
  };

  const res = NextResponse.json({ ok: true, user: session });
  res.cookies.set(LOCAL_SESSION_COOKIE, JSON.stringify(session), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return res;
}
