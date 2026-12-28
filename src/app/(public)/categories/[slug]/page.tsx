import { notFound } from "next/navigation";
import Link from "next/link";
import { getCategories, getContents } from "@/lib/nexora/data";
import { MaterialCard } from "@/components/materials/MaterialCard";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [categories, contents] = await Promise.all([
    getCategories(),
    getContents(),
  ]);

  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const categoryContents = contents.filter(
    (item) => item.category_id === category.id
  );

  return (
    <div className="min-h-screen bg-[#F5F4FA] px-4 py-12 text-[#111124] sm:px-6">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/library"
          className="text-xs font-semibold text-[#8065FF] hover:underline"
        >
          ← Назад до бібліотеки
        </Link>
        <div className="mt-4 mb-10 rounded-3xl bg-[#111124] p-8 text-[#F5F4FA]">
          <span
            className="inline-block rounded-full px-3 py-1 text-xs font-bold text-[#111124]"
            style={{ backgroundColor: category.accent_color || "#B8F36A" }}
          >
            Категорія #{category.sort_order}
          </span>
          <h1 className="mt-4 text-3xl font-black sm:text-4xl">{category.name}</h1>
          <p className="mt-2 max-w-2xl text-sm text-[#9B9BC2]">
            {category.description}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categoryContents.map((item) => (
            <MaterialCard key={item.id} content={item} surface="light" />
          ))}
        </div>
      </div>
    </div>
  );
}
