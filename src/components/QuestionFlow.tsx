"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Loader2,
  RotateCcw,
  Send,
} from "lucide-react";
import { useState } from "react";
import type { Question } from "@/types/morning";

interface QuestionFlowProps {
  questions: Question[];
  onBackToStory: () => void;
  onSubmitted: (isDemoMode: boolean) => void;
  onTriggerHeart: () => void;
}

const MOOD_OPTIONS = [
  "Seneng banget 😊",
  "Masih ngantuk 😴",
  "Kangen kamu 🥺",
  "Siap beraktivitas 💪",
];

export default function QuestionFlow({
  questions,
  onBackToStory,
  onSubmitted,
  onTriggerHeart,
}: QuestionFlowProps) {
  const [selectedMood, setSelectedMood] = useState<string>(MOOD_OPTIONS[0]);
  const [stepIndex, setStepIndex] = useState(0);
  const [answersMap, setAnswersMap] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const safeQuestions =
    questions.length > 0
      ? questions
      : [
          {
            id: "fallback-q-1",
            prompt: "Ada pesan manis buat aku pagi ini? 💌",
            placeholder: "Tulis jawaban kamu di sini ya...",
            order_index: 1,
            is_active: true,
          },
        ];

  const currentQuestion = safeQuestions[stepIndex];
  const currentValue = answersMap[currentQuestion.id] ?? "";
  const isLastStep = stepIndex === safeQuestions.length - 1;

  const handleNext = () => {
    setErrorMsg(null);
    if (!currentValue.trim()) {
      setErrorMsg("Isi dulu ya sayang jawabannya sebelum lanjut 💕");
      return;
    }
    setStepIndex((i) => Math.min(i + 1, safeQuestions.length - 1));
  };

  const handleSubmit = async () => {
    setErrorMsg(null);

    const payloadAnswers = safeQuestions
      .map((q) => ({
        question_id: q.id,
        question_text: q.prompt,
        answer_text: (answersMap[q.id] ?? "").trim(),
        mood: selectedMood,
      }))
      .filter((item) => item.answer_text.length > 0);

    if (payloadAnswers.length === 0) {
      setErrorMsg("Tulis minimal satu jawaban dulu ya 💕");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mood: selectedMood,
          answers: payloadAnswers,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Gagal mengirim jawaban. Coba lagi ya.");
        return;
      }

      onTriggerHeart();
      onSubmitted(Boolean(data.isDemoMode));
    } catch {
      setErrorMsg("Koneksi bermasalah. Coba kirim lagi ya!");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      className="w-full max-w-md mx-auto flex flex-col gap-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToStory}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-xs font-medium text-[#5E3E37] border border-[#F3DFD4] hover:bg-white transition cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Lihat Foto Lagi
        </button>

        <span className="rounded-full bg-[#FFE8DC] px-3 py-1 text-xs font-semibold text-[#C95159]">
          Pertanyaan {stepIndex + 1} / {safeQuestions.length}
        </span>
      </div>

      {/* Mood Picker */}
      <div className="rounded-3xl bg-white/90 p-4 shadow-sm border border-[#F6E4DB]">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#9E6B5E]">
          Mood kamu pagi ini gimana?
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {MOOD_OPTIONS.map((mood) => {
            const active = selectedMood === mood;
            return (
              <button
                key={mood}
                type="button"
                onClick={() => setSelectedMood(mood)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition cursor-pointer border ${
                  active
                    ? "bg-gradient-to-r from-[#E8636A] to-[#F49359] text-white border-transparent shadow-xs"
                    : "bg-[#FFF7F2] text-[#66463F] border-[#F3DFD4] hover:bg-[#FFEFE6]"
                }`}
              >
                {mood}
              </button>
            );
          })}
        </div>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.25 }}
          className="rounded-[28px] bg-white p-5 shadow-[0_18px_40px_-16px_rgba(209,112,92,0.25)] border border-[#F8E7DE]"
        >
          <div className="flex items-center gap-2 text-[#E8636A]">
            <HeartHandshake className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Dari Aku Untuk Kamu
            </span>
          </div>

          <h3 className="font-display mt-2 text-xl font-semibold text-[#2E1F1B] leading-snug">
            {currentQuestion.prompt}
          </h3>

          <textarea
            rows={4}
            value={currentValue}
            onChange={(e) =>
              setAnswersMap((prev) => ({
                ...prev,
                [currentQuestion.id]: e.target.value,
              }))
            }
            placeholder={currentQuestion.placeholder}
            className="mt-4 w-full rounded-2xl border border-[#F0D9CE] bg-[#FFFBF8] p-3.5 text-sm text-[#2E1F1B] placeholder:text-[#B38E84] focus:border-[#E8636A] focus:outline-none focus:ring-2 focus:ring-[#E8636A]/20 resize-none"
          />

          {errorMsg && (
            <p className="mt-2 text-xs font-medium text-[#D64045]">{errorMsg}</p>
          )}

          <div className="mt-4 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setErrorMsg(null);
                setStepIndex((i) => Math.max(0, i - 1));
              }}
              disabled={stepIndex === 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#F0D9CE] px-4 py-2.5 text-xs font-semibold text-[#66463F] hover:bg-[#FFF5EE] disabled:opacity-40 transition cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Sebelumnya
            </button>

            {isLastStep ? (
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={handleSubmit}
                disabled={submitting}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E8636A] to-[#F49359] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-105 disabled:opacity-70 transition cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Mengirim...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Kirim ke Aku 💌
                  </>
                )}
              </motion.button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E8636A] to-[#F49359] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-105 transition cursor-pointer"
              >
                Pertanyaan Berikutnya
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

interface DoneCardProps {
  isDemoMode: boolean;
  onReplay: () => void;
}

export function QuestionDoneCard({ isDemoMode, onReplay }: DoneCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-md mx-auto rounded-[32px] bg-white p-7 text-center shadow-[0_24px_54px_-16px_rgba(209,112,92,0.28)] border border-[#F8E7DE]"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.2, 1] }}
        transition={{ duration: 0.5 }}
        className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFE8E5] text-[#E8636A]"
      >
        <CheckCircle2 className="w-9 h-9" />
      </motion.div>

      <h2 className="font-display mt-4 text-2xl font-bold text-[#2E1F1B]">
        Makasih udah jawab, Sayang! 🥰
      </h2>
      <p className="mt-2.5 text-sm leading-relaxed text-[#6E4F47]">
        Jawaban kamu udah terkirim dan pasti aku baca. Semoga hari kamu hari ini
        semanis senyum kamu pagi ini ya! ☀️❤️
      </p>

      {isDemoMode && (
        <p className="mt-3 rounded-xl bg-[#FFF6EC] px-3 py-2 text-xs text-[#9C6545] border border-[#F8DFC4]">
          Saat ini berjalan di <strong>Demo Mode</strong>. Hubungkan Supabase di
          `.env.local` agar jawaban tersimpan permanen ke database.
        </p>
      )}

      <button
        type="button"
        onClick={onReplay}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#E8636A] to-[#F49359] px-5 py-3.5 text-sm font-semibold text-white shadow-sm hover:brightness-105 transition cursor-pointer"
      >
        <RotateCcw className="w-4 h-4" />
        Ulangi Ucapan Pagi ☀️
      </button>
    </motion.div>
  );
}
