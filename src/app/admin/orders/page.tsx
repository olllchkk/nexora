export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">Замовлення</h1>
      <div className="rounded-2xl border border-white/10 bg-[#19192E] p-6 text-sm text-[#9B9BC2]">
        Список замовлень із таблиці <code>orders</code> (статуси: pending, paid, failed, refunded).
      </div>
    </div>
  );
}
