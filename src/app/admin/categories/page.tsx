import { getCategories } from "@/lib/nexora/data";

export default async function AdminCategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">Категорії ({categories.length})</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="rounded-2xl border border-white/10 bg-[#19192E] p-5"
          >
            <p className="font-bold">{cat.name}</p>
            <p className="text-xs text-[#9B9BC2]">/{cat.slug}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
