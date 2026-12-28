"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { pushToast } = useToast();

  const isSupabaseReady = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder.supabase.co")
  );

  async function loginLocal(targetEmail: string, role?: "user" | "admin") {
    const res = await fetch("/api/auth/local", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "login", email: targetEmail, role }),
    });
    const data = await res.json();
    if (!res.ok) {
      pushToast(data.error || "Помилка входу", "error");
      return;
    }
    pushToast(
      data.user?.role === "admin" ? "Вхід як адмін виконано" : "Успішний вхід",
      "success"
    );
    router.push(data.user?.role === "admin" ? "/admin" : "/account");
    router.refresh();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (!isSupabaseReady) {
        await loginLocal(email);
        return;
      }

      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        pushToast(error.message, "error");
        return;
      }
      pushToast("Успішний вхід", "success");
      router.push("/account");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#111124] px-4 text-[#F5F4FA]">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#19192E] p-8">
        <Link href="/" className="text-lg font-black tracking-tight text-[#B8F36A]">
          NEXORA
        </Link>
        <h1 className="mt-4 text-2xl font-bold">Вхід у кабінет</h1>
        <p className="mt-1 text-sm text-[#9B9BC2]">
          Увійдіть, щоб відкрити придбані матеріали та файли.
        </p>

        {!isSupabaseReady && (
          <div className="mt-4 rounded-2xl border border-[#8065FF]/40 bg-[#8065FF]/10 p-3.5 text-xs text-[#F5F4FA]">
            <p className="font-semibold text-[#B8F36A]">Локальна авторизація активна</p>
            <p className="mt-1 opacity-85">
              Для входу в адмінку введіть <code>admin@nexora.ua</code> або натисніть кнопку нижче:
            </p>
            <button
              type="button"
              onClick={() => loginLocal("admin@nexora.ua", "admin")}
              className="mt-2.5 cursor-pointer rounded-lg bg-[#B8F36A] px-3 py-1.5 font-bold text-[#111124] hover:bg-[#A6E656]"
            >
              Увійти як Адмін (admin@nexora.ua)
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <Input
            label="Email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
          <Input
            label="Пароль"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
          <Button type="submit" variant="primary" className="w-full" disabled={loading}>
            {loading ? "Вхід..." : "Увійти"}
          </Button>
        </form>

        <div className="mt-6 flex items-center justify-between text-xs text-[#9B9BC2]">
          <Link href="/forgot-password" className="hover:text-white">
            Забули пароль?
          </Link>
          <Link href="/register" className="text-[#B8F36A] hover:underline">
            Створити акаунт
          </Link>
        </div>
      </div>
    </div>
  );
}
