import { NextResponse } from "next/server";
import { requireAdminSupabase } from "@/lib/api-helpers";
import type { AnimationStyle } from "@/types/morning";

const ALLOWED_STYLES: AnimationStyle[] = ["polaroid", "zoom", "slide", "heart"];

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const ctx = await requireAdminSupabase();
  if (!ctx.ok) return ctx.response;

  const { id } = await params;

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Format JSON tidak valid." }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};
  if (typeof body.title === "string") updates.title = body.title.trim();
  if (typeof body.subtitle === "string") updates.subtitle = body.subtitle.trim();
  if (typeof body.caption === "string") updates.caption = body.caption.trim();
  if (typeof body.image_url === "string") updates.image_url = body.image_url.trim();
  if (
    typeof body.animation_style === "string" &&
    ALLOWED_STYLES.includes(body.animation_style as AnimationStyle)
  ) {
    updates.animation_style = body.animation_style;
  }
  if (body.duration_ms !== undefined && Number.isFinite(Number(body.duration_ms))) {
    updates.duration_ms = Math.min(
      30000,
      Math.max(1500, Math.round(Number(body.duration_ms)))
    );
  }
  if (body.order_index !== undefined && Number.isFinite(Number(body.order_index))) {
    updates.order_index = Math.round(Number(body.order_index));
  }
  if (typeof body.is_active === "boolean") {
    updates.is_active = body.is_active;
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { error: "Tidak ada data yang diperbarui." },
      { status: 400 }
    );
  }

  const { data, error } = await ctx.supabase
    .from("slides")
    .update(updates)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json(
      { error: `Gagal memperbarui slide: ${error.message}` },
      { status: 500 }
    );
  }

  return NextResponse.json({ slide: data });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const ctx = await requireAdminSupabase();
  if (!ctx.ok) return ctx.response;

  const { id } = await params;
  const { error } = await ctx.supabase.from("slides").delete().eq("id", id);

  if (error) {
    return NextResponse.json(
      { error: `Gagal menghapus slide: ${error.message}` },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
