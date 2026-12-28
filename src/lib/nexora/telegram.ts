export function buildTelegramOrderUrl(
  productTitle: string,
  priceUah?: number | null
): string {
  const username = (
    process.env.NEXT_PUBLIC_TELEGRAM_USERNAME || "nexorastudy"
  ).replace(/^@/, "");

  const text = `Привіт! Хочу «${productTitle}»${priceUah ? ` (${priceUah} грн)` : ""}`;

  return `https://t.me/${username}?text=${encodeURIComponent(text)}`;
}
