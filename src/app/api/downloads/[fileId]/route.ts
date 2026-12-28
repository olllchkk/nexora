import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { hasContentAccess } from "@/lib/nexora/access";
import { getLocalSession, isSupabaseConfigured } from "@/lib/nexora/local-auth";
import type { Entitlement } from "@/lib/nexora/types";

export async function GET(
  _request: Request,
  context: { params: Promise<{ fileId: string }> }
) {
  try {
    const { fileId } = await context.params;

    if (!isSupabaseConfigured()) {
      const local = await getLocalSession();
      if (!local) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      if (local.role !== "admin") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }

      const safeName = path.basename(fileId).replace(/[^a-zA-Z0-9._-]/g, "");
      const filePath = path.join(
        process.cwd(),
        "storage",
        "private",
        safeName.endsWith(".pdf") ? safeName : `${safeName}.pdf`
      );

      try {
        const buffer = await fs.readFile(filePath);
        return new NextResponse(buffer, {
          status: 200,
          headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `inline; filename="${safeName}.pdf"`,
          },
        });
      } catch {
        return NextResponse.json(
          { error: "PDF файл не знайдено у storage/private/" },
          { status: 404 }
        );
      }
    }

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const admin = createAdminClient();
    const { data: file, error: fileError } = await admin
      .from("content_files")
      .select("*, content:contents(id, category_id, is_free, is_published)")
      .eq("id", fileId)
      .single();

    if (fileError || !file || !file.content) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    const content = file.content as {
      id: string;
      category_id: string;
      is_free: boolean;
      is_published: boolean;
    };

    const { data: entitlements } = await admin
      .from("entitlements")
      .select("*, entitlement_contents(content_id)")
      .eq("user_id", user.id)
      .eq("is_active", true);

    const allowed = hasContentAccess(
      content,
      (entitlements as Entitlement[]) ?? []
    );

    if (!allowed) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { data: signed, error: signError } = await admin.storage
      .from(file.storage_bucket || "nexora-private")
      .createSignedUrl(file.storage_path, 60);

    if (signError || !signed?.signedUrl) {
      return NextResponse.json(
        { error: "Failed to generate download link" },
        { status: 500 }
      );
    }

    await admin.from("downloads").insert({
      user_id: user.id,
      file_id: file.id,
      content_id: content.id,
    });

    return NextResponse.redirect(signed.signedUrl);
  } catch (err) {
    console.error("Download route error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
