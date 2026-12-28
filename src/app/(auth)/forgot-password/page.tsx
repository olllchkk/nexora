"use client";

import React, { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { pushToast } = useToast();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) {
        pushToast(error.message, "error");
        return;
      }
      pushToast("Посилання для скидання паролю надіслано на email", "success");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#111124] px-4 text-[#F5F4FA]">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#19192E] p-8">
        <h1 className="text-2xl font-bold">Відновлення паролю</h1>
        <p className="mt-1 text-sm text-[#9B9BC2]">
          Вкажіть email, і ми надішлемо інструкцію для зміни паролю.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <Input
            label="Email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
          <Button type="submit" variant="primary" className="w-full" disabled={loading}>
            {loading ? "Надсилання..." : "Надіслати посилання"}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-[#9B9BC2]">
          <Link href="/login" className="hover:text-white">
            ← Повернутися до входу
          </Link>
        </p>
      </div>
    </div>
  );
}
