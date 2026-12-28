import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#111124] px-4 text-[#F5F4FA]">
      <div className="w-full max-w-md rounded-3xl border border-[#B8F36A]/40 bg-[#19192E] p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#B8F36A]" />
        <h1 className="mt-4 text-2xl font-black">Оформлення через Telegram</h1>
        {order && (
          <p className="mt-2 text-xs text-[#9B9BC2]">
            Номер запиту: <span className="text-white">{order}</span>
          </p>
        )}
        <p className="mt-3 text-sm text-[#9B9BC2]">
          Отримання PDF-матеріалів відбувається напряму через Telegram @nexorastudy після донату на банку.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <a
            href="https://t.me/nexorastudy"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#B8F36A] py-3 text-sm font-bold text-[#111124]"
          >
            Написати в Telegram @nexorastudy
          </a>
          <Link
            href="/store"
            className="rounded-xl border border-white/15 py-3 text-sm font-semibold"
          >
            Повернутися до магазину
          </Link>
        </div>
      </div>
    </div>
  );
}
