import Link from "next/link";
import { redirect } from "next/navigation";
import {
  BookOpen,
  Download,
  Heart,
  LayoutDashboard,
  Receipt,
  User,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getLocalSession, isSupabaseConfigured } from "@/lib/nexora/local-auth";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";

const ACCOUNT_NAV = [
  { href: "/account", label: "Огляд", icon: LayoutDashboard },
  { href: "/account/library", label: "Моя бібліотека", icon: BookOpen },
  { href: "/account/favorites", label: "Обране", icon: Heart },
  { href: "/account/downloads", label: "Завантаження", icon: Download },
  { href: "/account/purchases", label: "Покупки", icon: Receipt },
  { href: "/account/profile", label: "Профіль", icon: User },
];

export default async function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isConfigured = isSupabaseConfigured();

  if (isConfigured) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      redirect("/login?next=/account");
    }
  } else {
    const local = await getLocalSession();
    if (!local) {
      redirect("/login?next=/account");
    }
  }

  return (
    <div className="flex min-h-screen bg-[#111124] text-[#F5F4FA] pb-16 md:pb-0">
      <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#19192E] p-6 md:flex md:flex-col md:justify-between">
        <div>
          <Link href="/" className="text-lg font-black text-[#B8F36A]">
            NEXORA
          </Link>
          <p className="mt-1 text-xs text-[#9B9BC2]">Особистий кабінет</p>

          <nav className="mt-8 space-y-1.5">
            {ACCOUNT_NAV.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#9B9BC2] transition hover:bg-white/5 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <Link
          href="/library"
          className="rounded-xl border border-white/10 bg-[#111124] px-4 py-2.5 text-center text-xs font-semibold hover:bg-[#222237]"
        >
          До каталогу →
        </Link>
      </aside>

      <main className="flex-1 p-5 sm:p-8">{children}</main>
      <MobileBottomNav />
    </div>
  );
}
