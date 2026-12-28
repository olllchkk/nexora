import type { Content, Entitlement } from "./types";

export function isEntitlementCurrentlyValid(entitlement: Entitlement): boolean {
  if (!entitlement.is_active) return false;
  if (entitlement.expires_at) {
    const expiresMs = new Date(entitlement.expires_at).getTime();
    if (Number.isFinite(expiresMs) && expiresMs <= Date.now()) {
      return false;
    }
  }
  return true;
}

export function hasContentAccess(
  content: Pick<Content, "id" | "category_id" | "is_free">,
  entitlements: Entitlement[]
): boolean {
  if (content.is_free) return true;

  for (const ent of entitlements) {
    if (!isEntitlementCurrentlyValid(ent)) continue;

    if (ent.access_type === "ALL_ACCESS") {
      return true;
    }

    if (
      ent.access_type === "DYNAMIC" &&
      ent.category_id &&
      ent.category_id === content.category_id
    ) {
      return true;
    }

    if (ent.access_type === "SNAPSHOT") {
      const snapshotIds = ent.entitlement_contents ?? [];
      if (snapshotIds.some((item) => item.content_id === content.id)) {
        return true;
      }
    }
  }

  return false;
}

export function getAccessibleContents(
  contents: Content[],
  entitlements: Entitlement[]
): Content[] {
  return contents.filter((content) => hasContentAccess(content, entitlements));
}
