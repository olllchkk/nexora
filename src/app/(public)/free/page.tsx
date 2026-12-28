import { getContents } from "@/lib/nexora/data";
import { MaterialCard } from "@/components/materials/MaterialCard";

export default async function FreeMaterialsPage() {
  const contents = await getContents();
  const freeContents = contents.filter((c) => c.is_free);

  return (
    <div className="min-h-screen bg-[#F5F4FA] px-4 py-12 text-[#111124] sm:px-6">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#8065FF]">
          OPEN ACCESS
        </p>
        <h1 className="mt-2 text-3xl font-black sm:text-4xl">
          Безкоштовні матеріали
        </h1>
        <p className="mt-2 mb-8 max-w-2xl text-sm text-[#525270]">
          Відкриті гайди, системні промпти й чеклисти, з яких варто почати знайомство з NEXORA.
        </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {freeContents.map((item) => (
            <MaterialCard key={item.id} content={item} surface="light" />
          ))}
        </div>
      </div>
    </div>
  );
}
