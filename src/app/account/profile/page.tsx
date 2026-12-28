import { createClient } from "@/lib/supabase/server";
import { getLocalSession, isSupabaseConfigured } from "@/lib/nexora/local-auth";

export default async function AccountProfilePage() {
  let email = "demo@nexora.ua";
  if (!isSupabaseConfigured()) {
    const local = await getLocalSession();
    if (local?.email) email = local.email;
  } else {
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user?.email) email = user.email;
    } catch {
      // ignore
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-3xl font-black">Налаштування профілю</h1>
      <div className="rounded-2xl border border-white/10 bg-[#19192E] p-6 space-y-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-[#9B9BC2]">Email</p>
          <p className="mt-1 text-base font-semibold">{email}</p>
        </div>
        <p className="text-xs text-[#9B9BC2]">
          Дані профілю синхронізуються з таблицею <code>public.profiles</code>.
        </p>
      </div>
    </div>
  );
}
