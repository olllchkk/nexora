import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Eye, Lock } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getLocalSession, isSupabaseConfigured } from "@/lib/nexora/local-auth";
import { getContentBySlug, getCurrentUserEntitlements } from "@/lib/nexora/data";
import { hasContentAccess } from "@/lib/nexora/access";
import { Badge } from "@/components/ui/Badge";
import { PromptCopyButton } from "@/components/materials/PromptCopyButton";
import { InteractiveChecklist } from "@/components/materials/InteractiveChecklist";
import { PdfDownloadButton } from "@/components/materials/PdfDownloadButton";
import { PdfPreviewGallery } from "@/components/materials/PdfPreviewGallery";
import { buildTelegramOrderUrl } from "@/lib/nexora/telegram";

export default async function MaterialArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = await getContentBySlug(slug);
  if (!content) notFound();

  let userId: string | undefined;
  let isAdmin = false;

  if (!isSupabaseConfigured()) {
    const local = await getLocalSession();
    userId = local?.id;
    isAdmin = local?.role === "admin";
  } else {
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      userId = user?.id;
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single();
        isAdmin = profile?.role === "admin";
      }
    } catch {
      userId = undefined;
    }
  }

  const entitlements = await getCurrentUserEntitlements(userId);
  const unlocked = isAdmin || hasContentAccess(content, entitlements);
  const checkoutSlug = content.product_slug || "all-access";
  const priceUah = content.price_uah ?? 1499;

  return (
    <div className="min-h-screen bg-[#F5F4FA] px-4 py-12 text-[#111124] sm:px-6">
      <article className="mx-auto max-w-4xl space-y-8">
        <div>
          <Link
            href="/library"
            className="text-xs font-semibold text-[#8065FF] hover:underline"
          >
            ← Повернутися до бібліотеки
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Badge tone={content.is_free ? "lime" : "primary"}>
              {content.is_free ? "Безкоштовно" : `Pro · ${priceUah} грн`}
            </Badge>
            <span className="inline-flex items-center gap-1 text-xs text-[#525270]">
              <Clock className="h-3.5 w-3.5" />
              {content.reading_time_min} хв читання
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
            {content.title}
          </h1>
          {content.summary && (
            <p className="mt-3 text-base text-[#525270]">{content.summary}</p>
          )}

          <div className="mt-5">
            <PdfDownloadButton
              unlocked={unlocked}
              fileId={content.file_id}
              checkoutSlug={checkoutSlug}
              productTitle={content.title}
              priceUah={priceUah}
            />
          </div>
        </div>

        {!unlocked ? (
          <div className="space-y-6">
            {content.preview_images && content.preview_images.length > 0 && (
              <PdfPreviewGallery images={content.preview_images} />
            )}

            {content.preview_html && (
              <div className="rounded-3xl border border-[#111124]/10 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8065FF]">
                  <Eye className="h-4 w-4" />
                  <span>Прев&apos;ю матеріалу (безкоштовний фрагмент)</span>
                </div>
                <div
                  className="prose prose-slate max-w-none [&>h2]:mt-5 [&>h2]:mb-2 [&>h2]:text-xl [&>h2]:font-bold [&>h3]:mt-4 [&>h3]:mb-2 [&>h3]:text-base [&>h3]:font-bold [&>p]:mb-3 [&>p]:leading-relaxed [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:space-y-1"
                  dangerouslySetInnerHTML={{ __html: content.preview_html }}
                />
              </div>
            )}

            <div className="rounded-3xl border border-[#8065FF]/30 bg-[#111124] p-8 text-center text-[#F5F4FA]">
              <Lock className="mx-auto h-10 w-10 text-[#FF9B54]" />
              <h2 className="mt-4 text-2xl font-bold">
                Повна версія + PDF доступні після оплати
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm text-[#9B9BC2]">
                Отримайте повний доступ до всіх блоків, готових шаблонів промптів, інтерактивного чеклисту та завантаження PDF за {priceUah} грн.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={buildTelegramOrderUrl(content.title, priceUah)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-[#B8F36A] px-6 py-3 text-sm font-bold text-[#111124] hover:bg-[#A6E656]"
                >
                  Хочу — {priceUah} грн
                </a>
                <Link
                  href="/store/three-workbooks-bundle"
                  className="rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold hover:bg-white/10"
                >
                  Бандл 3 в 1 — 249 грн
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {content.body_html && (
              <div
                className="prose prose-slate max-w-none rounded-2xl border border-[#111124]/10 bg-white p-6 shadow-sm sm:p-8 [&>h2]:mb-3 [&>h2]:text-2xl [&>h2]:font-bold [&>h3]:mt-6 [&>h3]:mb-2 [&>h3]:text-lg [&>h3]:font-bold [&>p]:mb-4 [&>p]:leading-relaxed [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:space-y-1.5"
                dangerouslySetInnerHTML={{ __html: content.body_html }}
              />
            )}

            {content.prompt_text && (
              <PromptCopyButton promptText={content.prompt_text} />
            )}

            {content.checklist_items && content.checklist_items.length > 0 && (
              <InteractiveChecklist items={content.checklist_items} />
            )}
          </div>
        )}
      </article>
    </div>
  );
}
