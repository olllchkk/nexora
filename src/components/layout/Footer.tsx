import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#111124] text-[#9B9BC2]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.jpeg"
              alt="NEXORA"
              className="h-8 w-8 rounded-lg object-cover"
            />
            <p className="text-lg font-bold text-[#F5F4FA]">NEXORA</p>
          </div>
          <p className="mt-2 text-xs font-semibold tracking-widest text-[#B8F36A]">
            KNOW MORE. CREATE BETTER.
          </p>
          <p className="mt-3 text-sm">
            Практичні PDF-воркбуки для початківців: промптинг, вайбкодинг і SMM простими словами.
          </p>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#F5F4FA]">
            Платформа
          </p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white">Головна</Link></li>
            <li><Link href="/store" className="hover:text-white">Магазин</Link></li>
            <li><Link href="/store/all-in-one-bundle" className="hover:text-white">Бандл «Все в одному»</Link></li>
            <li><Link href="/about" className="hover:text-white">Про NEXORA</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#F5F4FA]">
            Підтримка
          </p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/faq" className="hover:text-white">Питання та відповіді</Link></li>
            <li><Link href="/contacts" className="hover:text-white">Контакти</Link></li>
            <li><a href="https://t.me/nexorastudy" target="_blank" rel="noopener noreferrer" className="hover:text-white">Telegram @nexorastudy</a></li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#F5F4FA]">
            Правова інформація
          </p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/legal/terms" className="hover:text-white">Умови використання</Link></li>
            <li><Link href="/legal/privacy" className="hover:text-white">Політика конфіденційності</Link></li>
            <li><Link href="/legal/return-policy" className="hover:text-white">Політика повернення</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs">
        © {new Date().getFullYear()} NEXORA. Всі права захищено.
      </div>
    </footer>
  );
}
