import Link from "next/link";
import { getProductBySlug } from "@/lib/nexora/data";
import { CheckoutButton } from "@/features/checkout/CheckoutButton";
import { AccessBadge } from "@/features/entitlements/AccessBadge";

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product: productSlug = "all-access" } = await searchParams;
  const product = await getProductBySlug(productSlug);

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#111124] px-4 text-[#F5F4FA]">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Продукт не знайдено</h1>
          <Link href="/store" className="mt-4 inline-block text-sm text-[#B8F36A] underline">
            Повернутися до магазину
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#111124] px-4 py-12 text-[#F5F4FA]">
      <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#19192E] p-8">
        <AccessBadge accessType={product.access_type} />
        <h1 className="mt-4 text-2xl font-black">Оформлення замовлення</h1>
        <p className="mt-2 text-sm text-[#9B9BC2]">{product.description}</p>

        <div className="my-6 rounded-2xl border border-white/10 bg-[#111124] p-5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#9B9BC2]">Продукт</span>
            <span className="font-semibold">{product.title}</span>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
            <span className="text-sm text-[#9B9BC2]">До сплати</span>
            <span className="text-2xl font-black text-[#B8F36A]">
              {product.price_uah} грн
            </span>
          </div>
        </div>

        <CheckoutButton
          productSlug={product.slug}
          productTitle={product.title}
          priceUah={product.price_uah}
        />

        <p className="mt-4 text-center text-xs text-[#9B9BC2]">
          Натисніть «Хочу», щоб перейти в Telegram із готовим повідомленням.
        </p>
      </div>
    </div>
  );
}
