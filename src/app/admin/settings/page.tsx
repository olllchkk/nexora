export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">Налаштування платформи</h1>
      <div className="rounded-2xl border border-white/10 bg-[#19192E] p-6 text-sm text-[#9B9BC2]">
        Параметри WayForPay, Resend та змінні середовища перевіряються на сервері без експорту секретів у клієнт.
      </div>
    </div>
  );
}
