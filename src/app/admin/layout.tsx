import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getLocalSession, isSupabaseConfigured } from "@/lib/nexora/local-auth";

const ADMIN_NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/materials", label: "Матеріали" },
  { href: "/admin/categories", label: "Категорії" },
  { href: "/admin/products", label: "Продукти" },
  { href: "/admin/orders", label: "Замовлення" },
  { href: "/admin/payments", label: "Платежі" },
  { href: "/admin/users", label: "Користувачі" },
  { href: "/admin/files", label: "Файли" },
  { href: "/admin/analytics", label: "Аналітика" },
  { href: "/admin/settings", label: "Налаштування" },
];

export default async function AdminLayout({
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
      redirect("/login?next=/admin");
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile?.role !== "admin") {
      redirect("/account");
    }
  } else {
    const local = await getLocalSession();
    if (!local) {
      redirect("/login?next=/admin");
    }
    if (local.role !== "admin") {
      redirect("/account");
    }
  }

  return (
    <div className="flex min-h-screen bg-[#111124] text-[#F5F4FA]">
      <aside className="hidden w-60 shrink-0 border-r border-white/10 bg-[#19192E] p-5 md:block">
        <Link href="/admin" className="text-base font-black text-[#FF9B54]">
          NEXORA ADMIN
        </Link>
        <nav className="mt-6 space-y-1">
          {ADMIN_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-xl px-3 py-2 text-sm text-[#9B9BC2] transition hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-6 sm:p-8">{children}</main>
    </div>
  );
}
