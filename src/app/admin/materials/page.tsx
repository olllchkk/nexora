import { getCategories, getContents } from "@/lib/nexora/data";
import { MaterialEditor } from "@/features/admin/MaterialEditor";

export default async function AdminMaterialsPage() {
  const [contents, categories] = await Promise.all([
    getContents(),
    getCategories(),
  ]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">Керування матеріалами</h1>
      <MaterialEditor initialContents={contents} categories={categories} />
    </div>
  );
}
