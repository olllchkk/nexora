import Link from "next/link";

export async function Header({ surface = "dark" }: { surface?: "dark" | "light" }) {
  const isLight = surface === "light";

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md ${
        isLight
          ? "border-[#111124]/10 bg-[#F5F4FA]/90 text-[#111124]"
          : "border-white/10 bg-[#111124]/85 text-[#F5F4FA]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.jpeg"
            alt="NEXORA"
            className="h-9 w-9 rounded-xl object-cover"
          />
          <span className="text-lg">NEXORA</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link href="/" className="opacity-80 transition hover:opacity-100">
            Головна
          </Link>
          <Link href="/store" className="opacity-80 transition hover:opacity-100">
            Магазин
          </Link>
          <Link href="/store#bundles" className="opacity-80 transition hover:opacity-100">
            Бандл
          </Link>
          <Link href="/faq" className="opacity-80 transition hover:opacity-100">
            FAQ
          </Link>
          <Link href="/about" className="opacity-80 transition hover:opacity-100">
            Про нас
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/store/all-in-one-bundle"
            className="rounded-xl bg-[#B8F36A] px-4 py-2 text-xs font-bold text-[#111124] transition hover:bg-[#A6E656]"
          >
            Все в одному · 499 грн
          </Link>
        </div>
      </div>
    </header>
  );
}
