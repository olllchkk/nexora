import { Resend } from "resend";

export async function sendOrderPaidEmail(params: {
  to: string;
  orderReference: string;
  productTitle: string;
  amountUah: number;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("RESEND_API_KEY is not configured; skipping order email.");
    return { skipped: true };
  }

  const resend = new Resend(apiKey);
  const appUrl = process.env.APP_URL || "http://localhost:3000";

  const { data, error } = await resend.emails.send({
    from: "NEXORA <onboarding@resend.dev>",
    to: params.to,
    subject: `Доступ активовано — замовлення ${params.orderReference}`,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#111124; color:#F5F4FA; padding:32px; border-radius:16px;">
        <p style="color:#B8F36A; font-weight:700; letter-spacing:0.08em; margin:0 0 8px;">NEXORA · KNOW MORE. CREATE BETTER.</p>
        <h1 style="margin:0 0 16px; font-size:24px;">Оплату підтверджено!</h1>
        <p style="color:#9B9BC2; line-height:1.6;">
          Ваше замовлення <strong>${params.orderReference}</strong> на продукт <strong>${params.productTitle}</strong> (${params.amountUah} грн) успішно оплачено.
          Доступ до матеріалів уже відкрито у вашому кабінеті.
        </p>
        <a href="${appUrl}/account/library" style="display:inline-block; margin-top:20px; background:#8065FF; color:#FFFFFF; text-decoration:none; padding:12px 24px; border-radius:10px; font-weight:600;">
          Відкрити бібліотеку
        </a>
      </div>
    `,
  });

  if (error) {
    console.error("Resend email error:", error);
    return { error };
  }

  return { data };
}
