import { Badge } from "@/components/ui/Badge";
import type { AccessType } from "@/lib/nexora/types";

export function AccessBadge({ accessType }: { accessType: AccessType }) {
  if (accessType === "ALL_ACCESS") {
    return <Badge tone="lime">ALL ACCESS</Badge>;
  }
  if (accessType === "DYNAMIC") {
    return <Badge tone="info">DYNAMIC CATEGORY</Badge>;
  }
  return <Badge tone="primary">SNAPSHOT PACK</Badge>;
}
