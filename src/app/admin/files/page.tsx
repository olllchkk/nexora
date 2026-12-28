export default function AdminFilesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">Приватні файли</h1>
      <div className="rounded-2xl border border-white/10 bg-[#19192E] p-6 text-sm text-[#9B9BC2]">
        Керування файлами у приватному бакеті <code>nexora-private</code> (таблиця <code>content_files</code>). Видача лише через <code>/api/downloads/[fileId]</code>.
      </div>
    </div>
  );
}
