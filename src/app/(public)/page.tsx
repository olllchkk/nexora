import Link from "next/link";
import { ArrowRight, CheckCircle2, Heart, Sparkles, Zap } from "lucide-react";
import { getCategories, getContents } from "@/lib/nexora/data";
import { MaterialCard } from "@/components/materials/MaterialCard";
import { Badge } from "@/components/ui/Badge";

export default async function HomePage() {
  const [categories, contents] = await Promise.all([
    getCategories(),
    getContents(),
  ]);

  return (
    <div className="bg-[#111124] text-[#F5F4FA]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/10 px-4 py-20 sm:px-6 lg:py-28">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#8065FF]/25 blur-[120px]" />
        <div className="mx-auto max-w-6xl text-center">
          <Badge tone="lime" className="mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            KNOW MORE. CREATE BETTER.
          </Badge>
          <h1 className="mx-auto max-w-4xl text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl">
            Прості практичні воркбуки для{" "}
            <span className="bg-gradient-to-r from-[#8065FF] via-[#3C9EFF] to-[#B8F36A] bg-clip-text text-transparent">
              впевненого старту
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-[#9B9BC2] sm:text-lg">
            Зрозуміла база без складної теорії: готові промпти, покрокові чеклисти, приклади «до і після» та реальні міні-проєкти для початківців.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/store/all-in-one-bundle"
              className="inline-flex items-center gap-2 rounded-xl bg-[#B8F36A] px-7 py-4 text-sm font-bold text-[#111124] transition hover:bg-[#A6E656]"
            >
              Хочу все в одному — 499 грн
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/store"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#19192E] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#222237]"
            >
              Подивитись прев&apos;ю
            </Link>
          </div>
        </div>
      </section>

      {/* 2. METRICS / CHARITY */}
      <section className="border-b border-white/10 bg-[#19192E]/60 px-4 py-10 sm:px-6">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 text-center md:grid-cols-4">
          {[
            { value: String(categories.length), label: "Практичних напрямків" },
            { value: "від 99 грн", label: "Благодійний донат за PDF" },
            { value: "499 грн", label: "Максимум: усе в одному (6 PDF)" },
            { value: "10% на ЗСУ", label: "З кожного донату на армію" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/10 bg-[#111124]/60 p-5">
              <p className="text-2xl font-black text-[#B8F36A] sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs text-[#9B9BC2]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CATEGORIES GRID */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#8065FF]">
                Напрямки платформи
              </p>
              <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                {categories.length} категорій для старту
              </h2>
            </div>
            <Link href="/store" className="text-sm font-semibold text-[#3C9EFF] hover:underline">
              Усі матеріали →
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="group rounded-2xl border border-white/10 bg-[#19192E] p-6 transition hover:border-[#8065FF]/60 hover:bg-[#222237]"
              >
                <div
                  className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-[#111124]"
                  style={{ backgroundColor: cat.accent_color || "#8065FF" }}
                >
                  {cat.sort_order}
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-[#B8F36A]">
                  {cat.name}
                </h3>
                <p className="mt-2 text-sm text-[#9B9BC2]">{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW NEXORA WORKS */}
      <section className="border-y border-white/10 bg-[#19192E] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-black sm:text-4xl">
            Як отримати воркбук
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Обираєте матеріал",
                desc: "Переглядаєте прев'ю сторінок PDF прямо на сайті й обираєте воркбук або бандл.",
              },
              {
                step: "02",
                title: "Тиснете «Хочу»",
                desc: "Переходите в Telegram @nexorastudy із готовим повідомленням і робите донат на банку (від вказаної суми).",
              },
              {
                step: "03",
                title: "Отримуєте PDF одразу",
                desc: "Надсилаємо вам файл у Telegram — залишається назавжди, а 10% прибутку йде на ЗСУ.",
              },
            ].map((item) => (
              <div key={item.step} className="rounded-2xl border border-white/10 bg-[#111124] p-6">
                <span className="text-xs font-black tracking-widest text-[#8065FF]">
                  КРОК {item.step}
                </span>
                <h3 className="mt-3 text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-[#9B9BC2]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED MATERIALS */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#B8F36A]">
                Воркбуки та посібники
              </p>
              <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                Популярні матеріали
              </h2>
            </div>
            <Link href="/store" className="text-sm font-semibold text-[#B8F36A] hover:underline">
              Подивитись прев&apos;ю →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {contents.slice(0, 3).map((item) => (
              <MaterialCard key={item.id} content={item} surface="dark" />
            ))}
          </div>
        </div>
      </section>

      {/* 6. 3 BUNDLES */}
      <section className="border-y border-white/10 bg-[#19192E]/70 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-black sm:text-4xl">
            Готові бандли
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <Link
              href="/store/three-workbooks-bundle"
              className="rounded-2xl border border-white/10 bg-[#111124] p-6 transition hover:border-[#8065FF]"
            >
              <Badge tone="primary">249 ГРН</Badge>
              <h3 className="mt-4 text-xl font-bold">Бандл 3 воркбуків</h3>
              <p className="mt-2 text-sm text-[#9B9BC2]">
                «ПРОМПТ. ТОЧНО В ЦІЛЬ» + «ВАЙБ КОДИНГ» + «SMM БЕЗ КРІНЖУ».
              </p>
            </Link>
            <Link
              href="/store/three-guides-bundle"
              className="rounded-2xl border border-white/10 bg-[#111124] p-6 transition hover:border-[#3C9EFF]"
            >
              <Badge tone="info">299 ГРН</Badge>
              <h3 className="mt-4 text-xl font-bold">Бандл 3 посібників</h3>
              <p className="mt-2 text-sm text-[#9B9BC2]">
                «ШІ ВІЗУАЛ» + «Не все, що бачите, правда» + «ПОЧНИ ГОЛОСНО».
              </p>
            </Link>
            <Link
              href="/store/all-in-one-bundle"
              className="rounded-2xl border border-[#B8F36A]/50 bg-[#222237] p-6 transition hover:border-[#B8F36A]"
            >
              <Badge tone="lime">499 ГРН · МАКСИМУМ</Badge>
              <h3 className="mt-4 text-xl font-bold">Все в одному (6 PDF)</h3>
              <p className="mt-2 text-sm text-[#9B9BC2]">
                Усі 3 воркбуки + усі 3 посібники одним комплектом зі знижкою.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. MAX BUNDLE OFFER CARD */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-4xl rounded-3xl border border-[#8065FF]/50 bg-gradient-to-br from-[#19192E] via-[#222237] to-[#111124] p-8 sm:p-12">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <Badge tone="lime">МАКСИМАЛЬНИЙ НАБІР</Badge>
              <h2 className="mt-4 text-3xl font-black sm:text-4xl">
                ВСЕ В ОДНОМУ (6 PDF)
              </h2>
              <p className="mt-3 max-w-xl text-sm text-[#9B9BC2]">
                Усі 3 воркбуки та 3 посібники NEXORA одним пакетом. Благодійний проєкт: донат від вказаної вартості до будь-якої бажаної суми.
              </p>
              <ul className="mt-6 space-y-2 text-sm">
                {[
                  "Усі 6 оригінальних PDF-файлів назавжди",
                  "Доступ одразу після донату на банку",
                  "10% прибутку передаємо на ЗСУ",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#B8F36A]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shrink-0 rounded-2xl border border-white/10 bg-[#111124] p-6 text-center md:w-64">
              <p className="text-xs text-[#9B9BC2] line-through">644 грн</p>
              <p className="mt-1 text-4xl font-black text-[#B8F36A]">від 499 грн</p>
              <p className="mt-1 text-xs text-[#9B9BC2]">донат на банку</p>
              <Link
                href="/store/all-in-one-bundle"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#8065FF] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#6E52F5]"
              >
                <Zap className="h-4 w-4" />
                Хочу бандл
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CHARITY NOTE */}
      <section className="border-t border-white/10 bg-[#19192E]/50 px-4 py-16 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B8F36A]/20 text-[#B8F36A]">
              <Heart className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Благодійний проєкт · 10% на ЗСУ</h3>
              <p className="text-sm text-[#9B9BC2]">
                Кожен продукт можна отримати за донат на банку на суму від вказаної вартості до будь-якої бажаної.
              </p>
            </div>
          </div>
          <Link
            href="/faq"
            className="shrink-0 rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold hover:bg-white/10"
          >
            Питання та відповіді
          </Link>
        </div>
      </section>

      {/* 9. PREVIEW CTA */}
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-5xl rounded-2xl border border-white/10 bg-[#19192E] p-8 text-center">
          <h2 className="text-2xl font-black sm:text-3xl">
            Хочете спершу оцінити якість?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#9B9BC2]">
            На сторінці кожного воркбуку й посібника є реальні прев&apos;ю сторінок PDF, щоб ви бачили формат і подачу перед замовленням.
          </p>
          <Link
            href="/store"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
          >
            Подивитись прев&apos;ю
          </Link>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section className="border-t border-white/10 px-4 py-20 text-center sm:px-6">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF9B54]">
            NEXORA PLATFORM
          </p>
          <h2 className="mt-3 text-3xl font-black sm:text-5xl">
            KNOW MORE. CREATE BETTER.
          </h2>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/store/all-in-one-bundle"
              className="rounded-xl bg-[#B8F36A] px-6 py-3.5 text-sm font-bold text-[#111124] hover:bg-[#A6E656]"
            >
              Хочу все в одному — 499 грн
            </Link>
            <Link
              href="/store"
              className="rounded-xl border border-white/15 px-6 py-3.5 text-sm font-semibold hover:bg-white/10"
            >
              У магазин
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
