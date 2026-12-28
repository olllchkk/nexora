import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  buildWayForPayAck,
  verifyWayForPaySignature,
  type WayForPayWebhookPayload,
} from "@/lib/nexora/wayforpay";
import { sendOrderPaidEmail } from "@/lib/email/resend";

export async function POST(request: Request) {
  try {
    const merchantAccount = process.env.WAYFORPAY_MERCHANT_ACCOUNT;
    const secretKey = process.env.WAYFORPAY_SECRET_KEY;

    if (!merchantAccount || !secretKey) {
      return NextResponse.json(
        { error: "WayForPay credentials are not configured" },
        { status: 500 }
      );
    }

    const payload = (await request.json()) as WayForPayWebhookPayload;

    if (payload.merchantAccount !== merchantAccount) {
      return NextResponse.json(
        { error: "Invalid merchantAccount" },
        { status: 403 }
      );
    }

    if (!verifyWayForPaySignature(payload, secretKey)) {
      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 403 }
      );
    }

    const admin = createAdminClient();
    const { data: order, error: orderError } = await admin
      .from("orders")
      .select("id, total_amount, currency, customer_email, status")
      .eq("order_reference", payload.orderReference)
      .single();

    if (orderError || !order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const payloadAmount = Number(payload.amount);
    const dbAmount = Number(order.total_amount);

    if (
      !Number.isFinite(payloadAmount) ||
      Math.abs(payloadAmount - dbAmount) > 0.01 ||
      payload.currency !== "UAH" ||
      order.currency !== "UAH"
    ) {
      return NextResponse.json(
        { error: "Amount or currency mismatch" },
        { status: 400 }
      );
    }

    if (payload.transactionStatus === "Approved") {
      const transactionId = String(
        payload.transactionId || payload.authCode || payload.orderReference
      );

      const { data: rpcResult, error: rpcError } = await admin.rpc(
        "grant_order_entitlements",
        {
          p_order_id: order.id,
          p_provider: "wayforpay",
          p_transaction_id: transactionId,
          p_amount: payloadAmount,
          p_currency: payload.currency,
          p_raw_payload: payload,
        }
      );

      if (rpcError) {
        console.error("grant_order_entitlements RPC error:", rpcError);
        return NextResponse.json(
          { error: "Failed to grant entitlements" },
          { status: 500 }
        );
      }

      const firstRow = Array.isArray(rpcResult) ? rpcResult[0] : rpcResult;
      const alreadyPaid = Boolean(firstRow?.already_paid);

      if (!alreadyPaid && order.customer_email) {
        const { data: items } = await admin
          .from("order_items")
          .select("product:products(title)")
          .eq("order_id", order.id);

        const firstProduct = items?.[0]?.product as
          | { title?: string }
          | undefined;

        await sendOrderPaidEmail({
          to: order.customer_email,
          orderReference: payload.orderReference,
          productTitle: firstProduct?.title || "NEXORA Access",
          amountUah: dbAmount,
        });
      }
    } else if (
      payload.transactionStatus === "Declined" ||
      payload.transactionStatus === "Expired"
    ) {
      await admin
        .from("orders")
        .update({ status: "failed", updated_at: new Date().toISOString() })
        .eq("id", order.id)
        .eq("status", "pending");
    }

    return NextResponse.json(
      buildWayForPayAck(payload.orderReference, secretKey),
      { status: 200 }
    );
  } catch (err) {
    console.error("WayForPay webhook error:", err);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}
