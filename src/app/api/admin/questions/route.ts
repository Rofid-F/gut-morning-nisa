import { NextResponse } from "next/server";
import { requireAdminSupabase } from "@/lib/api-helpers";

export async function GET() {
  const ctx = await requireAdminSupabase();
  if (!ctx.ok) return ctx.response;

  const { data, error } = await ctx.supabase
    .from("questions")
    .select("*")
    .order("order_index", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    return NextResponse.json(
      { error: `Gagal memuat pertanyaan: ${error.message}` },
      { status: 500 }
    );
  }

  return NextResponse.json({ questions: data ?? [] });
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

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  const placeholder =
    typeof body.placeholder === "string" && body.placeholder.trim()
      ? body.placeholder.trim()
      : "Tulis jawaban kamu di sini ya...";

  if (!prompt) {
    return NextResponse.json(
      { error: "Teks pertanyaan wajib diisi." },
      { status: 400 }
    );
  }

  const payload = {
    prompt,
    placeholder,
    order_index: Number.isFinite(Number(body.order_index))
      ? Math.round(Number(body.order_index))
      : 0,
    is_active: typeof body.is_active === "boolean" ? body.is_active : true,
  };

  const { data, error } = await ctx.supabase
    .from("questions")
    .insert(payload)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json(
      { error: `Gagal menambah pertanyaan: ${error.message}` },
      { status: 500 }
    );
  }

  return NextResponse.json({ question: data }, { status: 201 });
}
