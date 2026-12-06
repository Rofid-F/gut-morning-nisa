import { connection } from "next/server";
import { DEMO_QUESTIONS, DEMO_SLIDES } from "@/lib/demo-data";
import { getSupabaseAnonClient, isSupabaseConfigured } from "@/lib/supabase";
import type { MorningContentResponse, Question, Slide } from "@/types/morning";

export async function loadMorningContent(): Promise<MorningContentResponse> {
  await connection();
  if (!isSupabaseConfigured()) {
    return {
      slides: DEMO_SLIDES,
      questions: DEMO_QUESTIONS,
      isDemoMode: true,
      usingDemoSlides: true,
      usingDemoQuestions: true,
    };
  }

  try {
    const supabase = getSupabaseAnonClient();

    const [slidesResult, questionsResult] = await Promise.all([
      supabase
        .from("slides")
        .select("*")
        .eq("is_active", true)
        .order("order_index", { ascending: true })
        .order("created_at", { ascending: true }),
      supabase
        .from("questions")
        .select("*")
        .eq("is_active", true)
        .order("order_index", { ascending: true })
        .order("created_at", { ascending: true }),
    ]);

    const dbSlides = (slidesResult.data ?? []) as Slide[];
    const dbQuestions = (questionsResult.data ?? []) as Question[];

    const usingDemoSlides = slidesResult.error !== null || dbSlides.length === 0;
    const usingDemoQuestions =
      questionsResult.error !== null || dbQuestions.length === 0;

    return {
      slides: usingDemoSlides ? DEMO_SLIDES : dbSlides,
      questions: usingDemoQuestions ? DEMO_QUESTIONS : dbQuestions,
      isDemoMode: false,
      usingDemoSlides,
      usingDemoQuestions,
    };
  } catch {
    return {
      slides: DEMO_SLIDES,
      questions: DEMO_QUESTIONS,
      isDemoMode: true,
      usingDemoSlides: true,
      usingDemoQuestions: true,
    };
  }
}
