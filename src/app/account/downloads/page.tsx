export default function AccountDownloadsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <h1 className="text-3xl font-black">Історія завантажень</h1>
      <div className="rounded-2xl border border-white/10 bg-[#19192E] p-8 text-sm text-[#9B9BC2]">
        Усі завантаження через <code>/api/downloads/[fileId]</code> логуються в таблиці <code>downloads</code> і з&apos;являться тут.
      </div>
    </div>
  );
}
