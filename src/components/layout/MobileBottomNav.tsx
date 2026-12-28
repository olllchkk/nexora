"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HelpCircle, Home, Layers, ShoppingBag } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Головна", icon: Home },
  { href: "/store", label: "Магазин", icon: ShoppingBag },
  { href: "/store/all-in-one-bundle", label: "Бандл", icon: Layers },
  { href: "/faq", label: "FAQ", icon: HelpCircle },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-white/10 bg-[#19192E]/95 py-2 backdrop-blur-md md:hidden">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 px-3 py-1 text-[11px] font-medium ${
              active ? "text-[#B8F36A]" : "text-[#9B9BC2]"
            }`}
          >
            <Icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
