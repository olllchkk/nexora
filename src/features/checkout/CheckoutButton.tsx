"use client";

import React from "react";
import { Send } from "lucide-react";
import { buildTelegramOrderUrl } from "@/lib/nexora/telegram";

export function CheckoutButton({
  productTitle,
  priceUah,
  label = "Хочу",
}: {
  productSlug?: string;
  productTitle?: string;
  priceUah?: number | null;
  label?: string;
}) {
  const href = buildTelegramOrderUrl(
    productTitle || "Воркбук NEXORA",
    priceUah
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#B8F36A] px-6 py-3.5 text-base font-bold text-[#111124] transition hover:bg-[#A6E656]"
    >
      <Send className="h-4 w-4" />
      <span>{label}</span>
    </a>
  );
}
