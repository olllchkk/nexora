import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Eye } from "lucide-react";
import { getContents, getProductBySlug } from "@/lib/nexora/data";
import { AccessBadge } from "@/features/entitlements/AccessBadge";
import { CheckoutButton } from "@/features/checkout/CheckoutButton";
import { PdfPreviewGallery } from "@/components/materials/PdfPreviewGallery";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, contents] = await Promise.all([
    getProductBySlug(slug),
    getContents(),
  ]);
  if (!product) notFound();

  const previewMaterial = contents.find((c) => c.product_slug === product.slug);
  const previewImages =
    previewMaterial?.preview_images ??
    (product.slug === "three-workbooks-bundle"
      ? [
          "/previews/prompt-workbook-p1.png",
          "/previews/vibecoding-p1.png",
          "/previews/smm-p1.png",
        ]
      : product.slug === "three-guides-bundle"
        ? [
            "/previews/ai-visual-p1.png",
            "/previews/truth-ai-p1.png",
            "/previews/start-loud-p1.png",
          ]
        : product.slug === "all-in-one-bundle"
          ? [
              "/previews/prompt-workbook-p1.png",
              "/previews/vibecoding-p1.png",
              "/previews/smm-p1.png",
              "/previews/ai-visual-p1.png",
              "/previews/truth-ai-p1.png",
              "/previews/start-loud-p1.png",
            ]
          : []);

  return (
    <div className="bg-[#111124] px-4 py-16 text-[#F5F4FA] sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/store"
          className="text-xs font-semibold text-[#3C9EFF] hover:underline"
        >
          ← Назад у магазин
        </Link>

        <div className="mt-6 rounded-3xl border border-white/10 bg-[#19192E] p-8 sm:p-10">
          <AccessBadge accessType={product.access_type} />
          <h1 className="mt-4 text-3xl font-black sm:text-4xl">
            {product.title}
          </h1>
          <p className="mt-3 text-base text-[#9B9BC2]">{product.description}</p>

          <div className="mt-8 grid gap-6 border-y border-white/10 py-6 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#9B9BC2]">
                Що входить
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#B8F36A]" />
                  <span>Миттєве отримання PDF у Telegram (@nexorastudy)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#B8F36A]" />
                  <span>Файл назавжди у вас — зручно з телефону чи для друку</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#B8F36A]" />
                  <span>Прев&apos;ю сторінок на сайті перед замовленням</span>
                </li>
              </ul>
              {previewMaterial && (
                <Link
                  href={`/materials/${previewMaterial.slug}`}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <Eye className="h-4 w-4 text-[#3C9EFF]" />
                  <span>Переглянути прев&apos;ю на сайті</span>
                </Link>
              )}
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-[#111124] p-6">
              <div>
                <p className="text-xs text-[#9B9BC2]">Вартість</p>
                <div className="mt-1 flex items-baseline gap-3">
                  <p className="text-4xl font-black text-[#B8F36A]">
                    {product.price_uah} грн
                  </p>
                  {product.compare_at_price_uah && (
                    <span className="text-sm text-[#9B9BC2] line-through">
                      {product.compare_at_price_uah} грн
                    </span>
                  )}
                </div>
              </div>
              <div className="mt-5">
                <CheckoutButton
                  productSlug={product.slug}
                  productTitle={product.title}
                  priceUah={product.price_uah}
                />
              </div>
            </div>
          </div>
        </div>

        {previewImages.length > 0 && (
          <div className="mt-8">
            <PdfPreviewGallery images={previewImages} />
          </div>
        )}
      </div>
    </div>
  );
}
