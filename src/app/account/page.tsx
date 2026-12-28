import Link from "next/link";
import { getContents, getCurrentUserEntitlements } from "@/lib/nexora/data";
import { getAccessibleContents } from "@/lib/nexora/access";
import { createClient } from "@/lib/supabase/server";
import { getLocalSession, isSupabaseConfigured } from "@/lib/nexora/local-auth";

export default async function AccountOverviewPage() {
  let userId: string | undefined;
  let email: string | undefined;
  let isAdmin = false;
  if (!isSupabaseConfigured()) {
    const local = await getLocalSession();
    userId = local?.id;
    email = local?.email;
    isAdmin = local?.role === "admin";
  } else {
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      userId = user?.id;
      email = user?.email;
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single();
        isAdmin = profile?.role === "admin";
      }
    } catch {
      userId = undefined;
    }
  }

  const [contents, entitlements] = await Promise.all([
    getContents(),
    getCurrentUserEntitlements(userId),
  ]);
  const accessible = isAdmin
    ? contents
    : getAccessibleContents(contents, entitlements);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-3xl font-black">Огляд кабінету</h1>
        <p className="mt-1 text-sm text-[#9B9BC2]">
          {email ? `Вітаємо, ${email}` : "Демо-режим кабінету"}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#19192E] p-5">
          <p className="text-xs text-[#9B9BC2]">Активні доступи</p>
          <p className="mt-2 text-3xl font-black text-[#B8F36A]">
            {entitlements.length}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#19192E] p-5">
          <p className="text-xs text-[#9B9BC2]">Доступних матеріалів</p>
          <p className="mt-2 text-3xl font-black text-[#8065FF]">
            {accessible.length}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#19192E] p-5">
          <p className="text-xs text-[#9B9BC2]">Тариф</p>
          <p className="mt-2 text-lg font-bold">
            {entitlements.some((e) => e.access_type === "ALL_ACCESS")
              ? "ALL ACCESS"
              : "Базовий"}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#19192E] p-6">
        <h2 className="text-lg font-bold">Швидкий старт</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/account/library"
            className="rounded-xl bg-[#8065FF] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Відкрити мою бібліотеку
          </Link>
          <Link
            href="/store/all-access"
            className="rounded-xl border border-[#B8F36A]/50 px-5 py-2.5 text-sm font-semibold text-[#B8F36A]"
          >
            Отримати ALL ACCESS
          </Link>
        </div>
      </div>
    </div>
  );
}
