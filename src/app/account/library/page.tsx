import { createClient } from "@/lib/supabase/server";
import { getLocalSession, isSupabaseConfigured } from "@/lib/nexora/local-auth";
import { getContents, getCurrentUserEntitlements } from "@/lib/nexora/data";
import { getAccessibleContents } from "@/lib/nexora/access";
import { MaterialCard } from "@/components/materials/MaterialCard";

export default async function AccountLibraryPage() {
  let userId: string | undefined;
  let isAdmin = false;

  if (!isSupabaseConfigured()) {
    const local = await getLocalSession();
    userId = local?.id;
    isAdmin = local?.role === "admin";
  } else {
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      userId = user?.id;
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single();
        isAdmin = profile?.role === "admin";
      }
    } catch {
      userId = undefined;
    }
  }

  const [contents, entitlements] = await Promise.all([
    getContents(),
    getCurrentUserEntitlements(userId),
  ]);
  const accessible = isAdmin
    ? contents
    : getAccessibleContents(contents, entitlements);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <h1 className="text-3xl font-black">Моя бібліотека</h1>
      <div className="grid gap-5 sm:grid-cols-2">
        {accessible.map((item) => (
          <MaterialCard key={item.id} content={item} hasAccess surface="dark" />
        ))}
      </div>
    </div>
  );
}
