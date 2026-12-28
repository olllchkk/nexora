export default function ContactsPage() {
  return (
    <div className="bg-[#111124] px-4 py-16 text-[#F5F4FA] sm:px-6">
      <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-[#19192E] p-8">
        <h1 className="text-3xl font-black">Контакти та підтримка</h1>
        <p className="mt-3 text-sm text-[#9B9BC2]">
          З питань отримання матеріалів, донатів або співпраці пишіть нам напряму в Telegram:
        </p>
        <div className="mt-6 space-y-3 text-sm">
          <p>
            Telegram:{" "}
            <a
              href="https://t.me/nexorastudy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#B8F36A] underline"
            >
              @nexorastudy
            </a>
          </p>
          <p className="text-[#9B9BC2]">
            Натисніть кнопку «Хочу» на будь-якому воркбуку чи бандлі, і відкриється чат із вже готовим повідомленням.
          </p>
        </div>
      </div>
    </div>
  );
}
