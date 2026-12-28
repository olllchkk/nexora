import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { buildWayForPayPurchaseSignature } from "@/lib/nexora/wayforpay";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { productSlug?: string };
    if (!body.productSlug) {
      return NextResponse.json(
        { error: "productSlug is required" },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: product, error: productError } = await supabase
      .from("products")
      .select("*")
      .eq("slug", body.productSlug)
      .eq("is_published", true)
      .single();

    if (productError || !product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const orderReference = `NX-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 7)
      .toUpperCase()}`;
    const totalAmount = Number(product.price_uah);

    const admin = createAdminClient();
    const { data: order, error: orderError } = await admin
      .from("orders")
      .insert({
        user_id: user.id,
        order_reference: orderReference,
        status: "pending",
        total_amount: totalAmount,
        currency: "UAH",
        customer_email: user.email ?? null,
      })
      .select()
      .single();

    if (orderError || !order) {
      return NextResponse.json(
        { error: "Failed to create order" },
        { status: 500 }
      );
    }

    await admin.from("order_items").insert({
      order_id: order.id,
      product_id: product.id,
      quantity: 1,
      unit_price: totalAmount,
    });

    const merchantAccount = process.env.WAYFORPAY_MERCHANT_ACCOUNT || "";
    const secretKey = process.env.WAYFORPAY_SECRET_KEY || "";
    const appUrl = process.env.APP_URL || "http://localhost:3000";
    const merchantDomainName = new URL(appUrl).hostname;
    const orderDate = Math.floor(Date.now() / 1000);

    const purchaseInput = {
      merchantAccount,
      merchantDomainName,
      orderReference,
      orderDate,
      amount: totalAmount,
      currency: "UAH",
      productNames: [product.title],
      productCounts: [1],
      productPrices: [totalAmount],
      returnUrl: `${appUrl}/checkout/success?order=${encodeURIComponent(orderReference)}`,
      serviceUrl: `${appUrl}/api/webhooks/wayforpay`,
      clientEmail: user.email ?? undefined,
    };

    const merchantSignature = secretKey
      ? buildWayForPayPurchaseSignature(purchaseInput, secretKey)
      : "";

    return NextResponse.json({
      orderReference,
      actionUrl: "https://secure.wayforpay.com/pay",
      fields: {
        merchantAccount: purchaseInput.merchantAccount,
        merchantDomainName: purchaseInput.merchantDomainName,
        orderReference: purchaseInput.orderReference,
        orderDate: purchaseInput.orderDate,
        amount: purchaseInput.amount,
        currency: purchaseInput.currency,
        "productName[]": purchaseInput.productNames[0],
        "productCount[]": purchaseInput.productCounts[0],
        "productPrice[]": purchaseInput.productPrices[0],
        returnUrl: purchaseInput.returnUrl,
        serviceUrl: purchaseInput.serviceUrl,
        clientEmail: purchaseInput.clientEmail ?? "",
        merchantSignature,
      },
    });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
