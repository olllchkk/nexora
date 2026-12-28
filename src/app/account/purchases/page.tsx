export default function AccountPurchasesPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <h1 className="text-3xl font-black">Мої покупки</h1>
      <div className="rounded-2xl border border-white/10 bg-[#19192E] p-8 text-sm text-[#9B9BC2]">
        Історія замовлень (<code>orders</code>) та підтверджених платежів WayForPay (<code>payments</code>).
      </div>
    </div>
  );
}
