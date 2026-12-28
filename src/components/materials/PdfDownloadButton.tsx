"use client";

import React from "react";
import { Download, FileText, Lock } from "lucide-react";
import { buildTelegramOrderUrl } from "@/lib/nexora/telegram";

export function PdfDownloadButton({
  unlocked,
  fileId,
  productTitle = "Воркбук NEXORA",
  priceUah = 99,
}: {
  unlocked: boolean;
  fileId?: string | null;
  checkoutSlug?: string;
  productTitle?: string;
  priceUah?: number;
}) {
  if (!unlocked) {
    const tgUrl = buildTelegramOrderUrl(productTitle, priceUah);
    return (
      <a
        href={tgUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-xl border border-[#FF9B54]/40 bg-[#19192E] px-4 py-2.5 text-sm font-semibold text-[#F5F4FA] transition hover:border-[#FF9B54] hover:bg-[#222237]"
      >
        <Lock className="h-4 w-4 text-[#FF9B54]" />
        <span>Хочу PDF · {priceUah} грн</span>
      </a>
    );
  }

  if (fileId) {
    return (
      <a
        href={`/api/downloads/${fileId}`}
        className="inline-flex items-center gap-2 rounded-xl bg-[#B8F36A] px-5 py-2.5 text-sm font-bold text-[#111124] transition hover:bg-[#A6E656]"
      >
        <Download className="h-4 w-4" />
        <span>Завантажити PDF</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#B8F36A] px-5 py-2.5 text-sm font-bold text-[#111124] transition hover:bg-[#A6E656]"
    >
      <FileText className="h-4 w-4" />
      <span>Зберегти / Завантажити PDF</span>
    </button>
  );
}
