import crypto from "node:crypto";

export interface WayForPayWebhookPayload {
  merchantAccount: string;
  orderReference: string;
  merchantSignature: string;
  amount: number | string;
  currency: string;
  transactionStatus: string;
  authCode?: string;
  cardPan?: string;
  reasonCode?: string;
  transactionId?: string;
  [key: string]: unknown;
}

export function verifyWayForPaySignature(
  payload: WayForPayWebhookPayload,
  secretKey: string
): boolean {
  if (!payload.merchantSignature || !secretKey) return false;

  const signString = [
    payload.merchantAccount,
    payload.orderReference,
    String(payload.amount),
    payload.currency,
    payload.authCode ?? "",
    payload.cardPan ?? "",
    payload.transactionStatus,
    payload.reasonCode ?? "",
  ].join(";");

  const expected = crypto
    .createHmac("md5", secretKey)
    .update(signString)
    .digest("hex");

  const actualBuf = Buffer.from(payload.merchantSignature, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  if (actualBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(actualBuf, expectedBuf);
}

export function buildWayForPayAck(orderReference: string, secretKey: string) {
  const status = "accept";
  const time = Math.floor(Date.now() / 1000);
  const signature = crypto
    .createHmac("md5", secretKey)
    .update([orderReference, status, String(time)].join(";"))
    .digest("hex");

  return { orderReference, status, time, signature };
}

export interface WayForPayPurchaseInput {
  merchantAccount: string;
  merchantDomainName: string;
  orderReference: string;
  orderDate: number;
  amount: number;
  currency: string;
  productNames: string[];
  productCounts: number[];
  productPrices: number[];
  returnUrl: string;
  serviceUrl: string;
  clientEmail?: string;
}

export function buildWayForPayPurchaseSignature(
  input: WayForPayPurchaseInput,
  secretKey: string
): string {
  const parts = [
    input.merchantAccount,
    input.merchantDomainName,
    input.orderReference,
    String(input.orderDate),
    String(input.amount),
    input.currency,
    ...input.productNames,
    ...input.productCounts.map(String),
    ...input.productPrices.map(String),
  ];

  return crypto
    .createHmac("md5", secretKey)
    .update(parts.join(";"))
    .digest("hex");
}
