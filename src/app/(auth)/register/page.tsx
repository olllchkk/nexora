"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { pushToast } = useToast();

  const isSupabaseReady = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder.supabase.co")
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (!isSupabaseReady) {
        const res = await fetch("/api/auth/local", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "register", fullName, email }),
        });
        const data = await res.json();
        if (!res.ok) {
          pushToast(data.error || "Помилка реєстрації", "error");
          return;
        }
        pushToast("Акаунт створено!", "success");
        router.push(data.user?.role === "admin" ? "/admin" : "/account");
        router.refresh();
        return;
      }

      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName },
        },
      });
      if (error) {
        pushToast(error.message, "error");
        return;
      }
      pushToast("Акаунт створено! Перевірте пошту або увійдіть.", "success");
      router.push("/login");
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
        <h1 className="mt-4 text-2xl font-bold">Реєстрація</h1>
        <p className="mt-1 text-sm text-[#9B9BC2]">
          Створіть акаунт NEXORA за 1 хвилину.
        </p>

        {!isSupabaseReady && (
          <div className="mt-4 rounded-2xl border border-[#8065FF]/40 bg-[#8065FF]/10 p-3.5 text-xs text-[#F5F4FA]">
            <p className="font-semibold text-[#B8F36A]">Локальна реєстрація активна</p>
            <p className="mt-1 opacity-85">
              Заповніть форму нижче — акаунт збережеться в локальній сесії. Для прав адміна використайте email <code>admin@nexora.ua</code>.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <Input
            label="Ім'я"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Олексій"
          />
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
            minLength={6}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Мінімум 6 символів"
          />
          <Button type="submit" variant="lime" className="w-full" disabled={loading}>
            {loading ? "Створення..." : "Зареєструватися"}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-[#9B9BC2]">
          Вже маєте акаунт?{" "}
          <Link href="/login" className="text-[#8065FF] hover:underline">
            Увійти
          </Link>
        </p>
      </div>
    </div>
  );
}
