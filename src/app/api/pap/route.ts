import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import {
  getSupabaseAdminClient,
  isSupabaseAdminConfigured,
} from "@/lib/supabase";

const MAX_FILE_SIZE_BYTES = 8 * 1024 * 1024; // 8 MB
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
    "image/heic": "heic",
  };
  return map[mimeType] || "jpg";
}

async function sendPapNotification({
  photoUrl,
  caption,
  origin,
}: {
  photoUrl: string;
  caption: string;
  origin: string;
}) {
  const tasks: Promise<unknown>[] = [];

  const ntfyTopic = process.env.NTFY_TOPIC?.trim();
  if (ntfyTopic) {
    tasks.push(
      fetch(`https://ntfy.sh/${encodeURIComponent(ntfyTopic)}`, {
        method: "POST",
        headers: {
          Title: "PAP Baru Dari Nisa!",
          Priority: "high",
          Tags: "camera_flash,blue_heart",
          Attach: photoUrl,
          Click: `${origin}/admin`,
        },
        body: `Nisa baru kirim PAP!\nNote: ${caption}`,
        signal: AbortSignal.timeout(5000),
      }).catch(() => undefined)
    );
  }

  const tgToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const tgChatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (tgToken && tgChatId) {
    tasks.push(
      fetch(`https://api.telegram.org/bot${tgToken}/sendPhoto`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: tgChatId,
          photo: photoUrl,
          caption: `📸 Nisa baru kirim PAP!\n\nNote: ${caption}\n\nLihat di admin: ${origin}/admin`,
        }),
        signal: AbortSignal.timeout(5000),
      }).catch(() => undefined)
    );
  }

  if (tasks.length > 0) {
    await Promise.allSettled(tasks);
  }
}

export async function POST(request: Request) {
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
  const rawCaption = formData.get("caption");
  const caption =
    typeof rawCaption === "string" && rawCaption.trim()
      ? rawCaption.trim().slice(0, 500)
      : "Ngirim PAP spesial buat Rofid 📸💖";

  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "Pilih foto PAP kamu dulu ya cantik 🥺" },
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
      { error: "Ukuran foto maksimal 8 MB ya." },
      { status: 400 }
    );
  }

  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json({
      ok: true,
      isDemoMode: true,
    });
  }

  try {
    const supabase = getSupabaseAdminClient();
    const ext = getSafeExtension(file.name, file.type);
    const path = `pap/${Date.now()}-${randomUUID()}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadError } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(path, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json(
        { error: `Gagal mengupload PAP: ${uploadError.message}` },
        { status: 500 }
      );
    }

    const { data: publicUrlData } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(path);

    const photoUrl = publicUrlData.publicUrl;

    const { error: insertError } = await supabase.from("answers").insert({
      question_id: null,
      question_text: "Boleh aku minta PAP kamu gakkkk? 🥺📸",
      answer_text: caption,
      mood: "Kirim PAP 📸",
      photo_url: photoUrl,
    });

    if (insertError) {
      return NextResponse.json(
        { error: `Foto terupload tapi gagal simpan catatan: ${insertError.message}` },
        { status: 500 }
      );
    }

    let origin = "https://gut-morning-nisa.vercel.app";
    try {
      origin = new URL(request.url).origin;
    } catch {
      // fallback default origin
    }

    await sendPapNotification({ photoUrl, caption, origin });

    return NextResponse.json({
      ok: true,
      photoUrl,
      isDemoMode: false,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Terjadi kesalahan saat kirim PAP.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
