import { NextResponse } from "next/server";
import { requireAdminSupabase } from "@/lib/api-helpers";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const ctx = await requireAdminSupabase();
  if (!ctx.ok) return ctx.response;

  const { id } = await params;
  const { error } = await ctx.supabase.from("answers").delete().eq("id", id);

  if (error) {
    return NextResponse.json(
      { error: `Gagal menghapus jawaban: ${error.message}` },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
