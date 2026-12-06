import { NextResponse } from "next/server";
import { requireAdminSupabase } from "@/lib/api-helpers";

export async function GET() {
  const ctx = await requireAdminSupabase();
  if (!ctx.ok) return ctx.response;

  const { data, error } = await ctx.supabase
    .from("answers")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) {
    return NextResponse.json(
      { error: `Gagal memuat jawaban: ${error.message}` },
      { status: 500 }
    );
  }

  return NextResponse.json({ answers: data ?? [] });
}
