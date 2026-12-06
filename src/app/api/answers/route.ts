import { NextResponse } from "next/server";
import { getSupabaseAnonClient, isSupabaseConfigured } from "@/lib/supabase";

interface AnswerInput {
  question_id?: string | null;
  question_text?: string;
  answer_text?: string;
  mood?: string | null;
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Format data tidak valid." },
      { status: 400 }
    );
  }

  const rawList: AnswerInput[] = Array.isArray(
    (body as { answers?: unknown })?.answers
  )
    ? ((body as { answers: AnswerInput[] }).answers ?? [])
    : [body as AnswerInput];

  const mood =
    typeof (body as { mood?: unknown })?.mood === "string"
      ? (body as { mood: string }).mood.trim().slice(0, 80)
      : null;

  const cleaned = rawList
    .map((item) => {
      const questionText =
        typeof item?.question_text === "string"
          ? item.question_text.trim().slice(0, 500)
          : "";
      const answerText =
        typeof item?.answer_text === "string"
          ? item.answer_text.trim().slice(0, 2000)
          : "";
      const itemMood =
        typeof item?.mood === "string" && item.mood.trim()
          ? item.mood.trim().slice(0, 80)
          : mood;
      const questionId =
        typeof item?.question_id === "string" && UUID_REGEX.test(item.question_id)
          ? item.question_id
          : null;

      return {
        question_id: questionId,
        question_text: questionText || "Pertanyaan Pagi",
        answer_text: answerText,
        mood: itemMood,
      };
    })
    .filter((item) => item.answer_text.length > 0);

  if (cleaned.length === 0) {
    return NextResponse.json(
      { error: "Minimal satu jawaban harus diisi sebelum dikirim ya." },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      ok: true,
      isDemoMode: true,
      savedCount: cleaned.length,
    });
  }

  try {
    const supabase = getSupabaseAnonClient();
    const { error } = await supabase.from("answers").insert(cleaned);

    if (error) {
      return NextResponse.json(
        { error: `Gagal menyimpan jawaban: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      isDemoMode: false,
      savedCount: cleaned.length,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Terjadi kesalahan server.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
