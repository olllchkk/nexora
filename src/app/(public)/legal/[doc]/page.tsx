import { notFound } from "next/navigation";

const LEGAL_DOCS: Record<string, { title: string; body: string }> = {
  terms: {
    title: "Умови використання (Terms of Service)",
    body: "Користувач отримує персональну невиключну ліцензію на використання матеріалів платформи NEXORA для власних або командних проєктів без права перепродажу.",
  },
  privacy: {
    title: "Політика конфіденційності (Privacy Policy)",
    body: "Платформа NEXORA не збирає та не зберігає ваші персональні дані, паролі чи email-адреси. Усі звернення та видача PDF-матеріалів відбуваються напряму через Telegram @nexorastudy після добровільного донату на банку.",
  },
  "return-policy": {
    title: "Політика повернення (Return Policy)",
    body: "NEXORA — благодійний проєкт, де доступ до PDF-матеріалів надається за добровільний донат на банку (10% прибутку передаємо на ЗСУ). Якщо у вас виникли технічні труднощі з отриманням або відкриттям файлу, напишіть у Telegram @nexorastudy — ми оперативно надішлемо файл повторно або допоможемо.",
  },
};

export default async function LegalDocPage({
  params,
}: {
  params: Promise<{ doc: string }>;
}) {
  const { doc } = await params;
  const entry = LEGAL_DOCS[doc];
  if (!entry) notFound();

  return (
    <div className="bg-[#111124] px-4 py-16 text-[#F5F4FA] sm:px-6">
      <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-[#19192E] p-8">
        <h1 className="text-3xl font-black">{entry.title}</h1>
        <p className="mt-4 text-sm leading-relaxed text-[#9B9BC2]">{entry.body}</p>
      </div>
    </div>
  );
}
