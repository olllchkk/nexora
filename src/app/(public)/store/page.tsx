import Link from "next/link";
import { getContents, getProducts } from "@/lib/nexora/data";
import { AccessBadge } from "@/features/entitlements/AccessBadge";
import { buildTelegramOrderUrl } from "@/lib/nexora/telegram";

export default async function StorePage() {
  const [products, contents] = await Promise.all([
    getProducts(),
    getContents(),
  ]);

  return (
    <div className="bg-[#111124] px-4 py-16 text-[#F5F4FA] sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B8F36A]">
            NEXORA STORE
          </p>
          <h1 className="mt-2 text-3xl font-black sm:text-5xl">
            Оберіть свій формат доступу
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#9B9BC2]">
            Купуйте окремі набори (Snapshot), динамічні категорії або повний ALL ACCESS на всю платформу.
          </p>
        </div>

        <div id="bundles" className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => {
            const matched = contents.find((c) => c.product_slug === product.slug);
            const cover =
              matched?.preview_images?.[0] ??
              (product.slug === "three-workbooks-bundle"
                ? "/previews/prompt-workbook-p1.png"
                : product.slug === "three-guides-bundle"
                  ? "/previews/ai-visual-p1.png"
                  : product.slug === "all-in-one-bundle"
                    ? "/previews/start-loud-p1.png"
                    : null);

            return (
              <div
                key={product.id}
                className={`flex flex-col justify-between rounded-3xl border p-6 ${
                  product.is_featured
                    ? "border-[#B8F36A]/60 bg-[#222237]"
                    : "border-white/10 bg-[#19192E]"
                }`}
              >
                <div>
                  {cover && (
                    <Link
                      href={`/store/${product.slug}`}
                      className="mb-4 block overflow-hidden rounded-2xl border border-white/10 bg-[#111124]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cover}
                        alt={product.title}
                        className="aspect-[600/420] w-full object-cover object-top transition duration-300 hover:scale-[1.03]"
                      />
                    </Link>
                  )}

                  <div className="mb-3 flex items-center justify-between gap-2">
                    <AccessBadge accessType={product.access_type} />
                    {product.badge_text && (
                      <span className="text-xs font-semibold text-[#FF9B54]">
                        {product.badge_text}
                      </span>
                    )}
                  </div>

                  <h2 className="text-xl font-bold">{product.title}</h2>
                  <p className="mt-2 text-sm text-[#9B9BC2]">
                    {product.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-black text-[#B8F36A]">
                      {product.price_uah} грн
                    </span>
                    {product.compare_at_price_uah && (
                      <span className="text-sm text-[#9B9BC2] line-through">
                        {product.compare_at_price_uah} грн
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex gap-3">
                    <Link
                      href={`/store/${product.slug}`}
                      className="flex-1 rounded-xl border border-white/15 py-2.5 text-center text-sm font-semibold hover:bg-white/10"
                    >
                      Прев&apos;ю
                    </Link>
                    <a
                      href={buildTelegramOrderUrl(product.title, product.price_uah)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 rounded-xl bg-[#8065FF] py-2.5 text-center text-sm font-bold text-white hover:bg-[#6E52F5]"
                    >
                      Хочу
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
