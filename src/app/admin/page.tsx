import { getCategories, getContents, getProducts } from "@/lib/nexora/data";

export default async function AdminDashboardPage() {
  const [categories, contents, products] = await Promise.all([
    getCategories(),
    getContents(),
    getProducts(),
  ]);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-black">Admin Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#19192E] p-5">
          <p className="text-xs text-[#9B9BC2]">Категорії</p>
          <p className="mt-2 text-3xl font-black text-[#8065FF]">
            {categories.length}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#19192E] p-5">
          <p className="text-xs text-[#9B9BC2]">Матеріали</p>
          <p className="mt-2 text-3xl font-black text-[#B8F36A]">
            {contents.length}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#19192E] p-5">
          <p className="text-xs text-[#9B9BC2]">Продукти</p>
          <p className="mt-2 text-3xl font-black text-[#3C9EFF]">
            {products.length}
          </p>
        </div>
      </div>
    </div>
  );
}
