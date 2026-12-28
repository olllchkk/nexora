export default function AdminPaymentsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">Платежі WayForPay</h1>
      <div className="rounded-2xl border border-white/10 bg-[#19192E] p-6 text-sm text-[#9B9BC2]">
        Транзакції з таблиці <code>payments</code> із захистом від дублів по <code>(order_id, provider, transaction_id)</code>.
      </div>
    </div>
  );
}
