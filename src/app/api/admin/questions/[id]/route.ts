import { NextResponse } from "next/server";
import { requireAdminSupabase } from "@/lib/api-helpers";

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
  if (typeof body.prompt === "string" && body.prompt.trim()) {
    updates.prompt = body.prompt.trim();
  }
  if (typeof body.placeholder === "string") {
    updates.placeholder = body.placeholder.trim() || "Tulis jawaban kamu di sini ya...";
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
    .from("questions")
    .update(updates)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json(
      { error: `Gagal memperbarui pertanyaan: ${error.message}` },
      { status: 500 }
    );
  }

  return NextResponse.json({ question: data });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const ctx = await requireAdminSupabase();
  if (!ctx.ok) return ctx.response;

  const { id } = await params;
  const { error } = await ctx.supabase.from("questions").delete().eq("id", id);

  if (error) {
    return NextResponse.json(
      { error: `Gagal menghapus pertanyaan: ${error.message}` },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
