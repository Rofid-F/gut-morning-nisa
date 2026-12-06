import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { requireAdminSupabase } from "@/lib/api-helpers";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const BUCKET_NAME = "morning-photos";

function getSafeExtension(fileName: string, mimeType: string): string {
  const extFromName = fileName.split(".").pop()?.toLowerCase();
  if (extFromName && /^[a-z0-9]{2,5}$/.test(extFromName)) {
    return extFromName;
  }
  const map: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
    "image/avif": "avif",
  };
  return map[mimeType] || "jpg";
}

export async function POST(request: Request) {
  const ctx = await requireAdminSupabase();
  if (!ctx.ok) return ctx.response;

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Data upload harus berupa multipart/form-data." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "File foto tidak ditemukan." },
      { status: 400 }
    );
  }

  if (!file.type.startsWith("image/")) {
    return NextResponse.json(
      { error: "File harus berupa gambar (JPG, PNG, WebP, GIF)." },
      { status: 400 }
    );
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return NextResponse.json(
      { error: "Ukuran foto maksimal 5 MB." },
      { status: 400 }
    );
  }

  const ext = getSafeExtension(file.name, file.type);
  const path = `slides/${Date.now()}-${randomUUID()}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error: uploadError } = await ctx.supabase.storage
    .from(BUCKET_NAME)
    .upload(path, buffer, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    return NextResponse.json(
      {
        error: `Gagal mengupload foto ke Supabase Storage: ${uploadError.message}. Pastikan bucket 'morning-photos' sudah dibuat (jalankan supabase/schema.sql).`,
      },
      { status: 500 }
    );
  }

  const { data: publicUrlData } = ctx.supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(path);

  return NextResponse.json({
    url: publicUrlData.publicUrl,
    path,
  });
}
