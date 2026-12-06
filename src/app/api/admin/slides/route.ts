import { NextResponse } from "next/server";
import { requireAdminSupabase } from "@/lib/api-helpers";
import type { AnimationStyle } from "@/types/morning";

const ALLOWED_STYLES: AnimationStyle[] = ["polaroid", "zoom", "slide", "heart"];

function normalizeAnimationStyle(value: unknown): AnimationStyle {
  if (typeof value === "string" && ALLOWED_STYLES.includes(value as AnimationStyle)) {
    return value as AnimationStyle;
  }
  return "polaroid";
}

function clampDuration(value: unknown): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return 5000;
  return Math.min(30000, Math.max(1500, Math.round(num)));
}

export async function GET() {
  const ctx = await requireAdminSupabase();
  if (!ctx.ok) return ctx.response;

  const { data, error } = await ctx.supabase
    .from("slides")
    .select("*")
    .order("order_index", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    return NextResponse.json(
      { error: `Gagal memuat slides: ${error.message}` },
      { status: 500 }
    );
  }

  return NextResponse.json({ slides: data ?? [] });
}

export async function POST(request: Request) {
  const ctx = await requireAdminSupabase();
  if (!ctx.ok) return ctx.response;

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Format JSON tidak valid." }, { status: 400 });
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const subtitle = typeof body.subtitle === "string" ? body.subtitle.trim() : "";
  const caption = typeof body.caption === "string" ? body.caption.trim() : "";
  const imageUrl = typeof body.image_url === "string" ? body.image_url.trim() : "";

  if (!title || !imageUrl) {
    return NextResponse.json(
      { error: "Judul dan foto wajib diisi." },
      { status: 400 }
    );
  }

  const payload = {
    title,
    subtitle,
    caption,
    image_url: imageUrl,
    animation_style: normalizeAnimationStyle(body.animation_style),
    duration_ms: clampDuration(body.duration_ms),
    order_index: Number.isFinite(Number(body.order_index))
      ? Math.round(Number(body.order_index))
      : 0,
    is_active: typeof body.is_active === "boolean" ? body.is_active : true,
  };

  const { data, error } = await ctx.supabase
    .from("slides")
    .insert(payload)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json(
      { error: `Gagal menambah slide: ${error.message}` },
      { status: 500 }
    );
  }

  return NextResponse.json({ slide: data }, { status: 201 });
}
