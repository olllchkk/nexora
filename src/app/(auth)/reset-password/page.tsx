"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { pushToast } = useToast();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        pushToast(error.message, "error");
        return;
      }
      pushToast("Пароль успішно оновлено", "success");
      router.push("/account");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#111124] px-4 text-[#F5F4FA]">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#19192E] p-8">
        <h1 className="text-2xl font-bold">Новий пароль</h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <Input
            label="Новий пароль"
            type="password"
            minLength={6}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Мінімум 6 символів"
          />
          <Button type="submit" variant="lime" className="w-full" disabled={loading}>
            {loading ? "Збереження..." : "Оновити пароль"}
          </Button>
        </form>
      </div>
    </div>
  );
}
