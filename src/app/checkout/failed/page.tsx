import Link from "next/link";
import { XCircle } from "lucide-react";

export default function CheckoutFailedPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#111124] px-4 text-[#F5F4FA]">
      <div className="w-full max-w-md rounded-3xl border border-[#FF795C]/40 bg-[#19192E] p-8 text-center">
        <XCircle className="mx-auto h-12 w-12 text-[#FF795C]" />
        <h1 className="mt-4 text-2xl font-black">Оплату не завершено</h1>
        <p className="mt-3 text-sm text-[#9B9BC2]">
          Платіж було скасовано або відхилено банком. Спробуйте ще раз або зверніться до підтримки.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <Link
            href="/store"
            className="rounded-xl bg-[#8065FF] py-3 text-sm font-bold text-white"
          >
            Спробувати знову
          </Link>
          <Link
            href="/contacts"
            className="rounded-xl border border-white/15 py-3 text-sm font-semibold"
          >
            Зв&apos;язатися з підтримкою
          </Link>
        </div>
      </div>
    </div>
  );
}
