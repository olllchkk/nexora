import { createClient } from "@/lib/supabase/server";
import {
  getCategories,
  getContents,
  getCurrentUserEntitlements,
} from "@/lib/nexora/data";
import { getAccessibleContents } from "@/lib/nexora/access";
import { LibraryBrowser } from "@/features/catalog/LibraryBrowser";

export default async function LibraryPage() {
  let userId: string | undefined;
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    userId = user?.id;
  } catch {
    userId = undefined;
  }

  const [categories, contents, entitlements] = await Promise.all([
    getCategories(),
    getContents(),
    getCurrentUserEntitlements(userId),
  ]);

  const accessibleIds = getAccessibleContents(contents, entitlements).map(
    (c) => c.id
  );

  return (
    <div className="min-h-screen bg-[#F5F4FA] px-4 py-12 text-[#111124] sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#8065FF]">
            NEXORA LIBRARY
          </p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">
            Бібліотека знань та інструментів
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#525270]">
            Шукайте гайди, системні промпти й чеклисти за категорією, форматом або рівнем доступу.
          </p>
        </div>

        <LibraryBrowser
          contents={contents}
          categories={categories}
          accessibleIds={accessibleIds}
        />
      </div>
    </div>
  );
}
