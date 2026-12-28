import Link from "next/link";
import { Clock, Lock, Unlock } from "lucide-react";
import type { Content } from "@/lib/nexora/types";
import { Badge } from "@/components/ui/Badge";

export function MaterialCard({
  content,
  hasAccess = false,
  surface = "light",
}: {
  content: Content;
  hasAccess?: boolean;
  surface?: "light" | "dark";
}) {
  const unlocked = content.is_free || hasAccess;
  const isLight = surface === "light";

  return (
    <Link
      href={`/materials/${content.slug}`}
      className={`group flex flex-col justify-between rounded-2xl border p-5 transition-all hover:-translate-y-0.5 ${
        isLight
          ? "border-[#111124]/10 bg-white text-[#111124] shadow-sm hover:border-[#8065FF]/50 hover:shadow-md"
          : "border-white/10 bg-[#19192E] text-[#F5F4FA] hover:border-[#8065FF]/60"
      }`}
    >
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <Badge tone={content.is_free ? "lime" : unlocked ? "info" : "primary"}>
            {content.is_free ? "Безкоштовно" : unlocked ? "Відкрито" : "Pro"}
          </Badge>
          <span className="inline-flex items-center gap-1 text-xs opacity-65">
            <Clock className="h-3.5 w-3.5" />
            {content.reading_time_min} хв
          </span>
        </div>

        <h3 className="text-lg font-bold leading-snug group-hover:text-[#8065FF]">
          {content.title}
        </h3>
        {content.summary && (
          <p className="mt-2 line-clamp-3 text-sm opacity-75">{content.summary}</p>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-current/10 pt-3 text-xs font-medium">
        <span className="uppercase tracking-wider opacity-70">
          {content.category?.name || content.format}
        </span>
        <span className="inline-flex items-center gap-1">
          {unlocked ? (
            <>
              <Unlock className="h-3.5 w-3.5 text-[#B8F36A]" />
              Читати
            </>
          ) : (
            <>
              <Lock className="h-3.5 w-3.5 text-[#FF9B54]" />
              Доступ
            </>
          )}
        </span>
      </div>
    </Link>
  );
}
