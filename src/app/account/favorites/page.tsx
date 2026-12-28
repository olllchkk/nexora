export default function AccountFavoritesPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <h1 className="text-3xl font-black">Обрані матеріали</h1>
      <div className="rounded-2xl border border-white/10 bg-[#19192E] p-8 text-sm text-[#9B9BC2]">
        Тут відображатимуться матеріали, які ви додали в обране (таблиця <code>favorites</code>).
      </div>
    </div>
  );
}
