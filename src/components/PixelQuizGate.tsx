"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PixelHeart, PixelSparkle } from "@/components/PixelArt";

interface QuizOption {
  id: string;
  label: string;
  isCorrect: boolean;
  wrongPopup?: string;
  wrongSubtext?: string;
}

interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  requireAll?: boolean;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    question: "Apa makanan favorite rofid?",
    options: [
      { id: "q1-a", label: "Ayam", isCorrect: true },
      {
        id: "q1-b",
        label: "Ikan tongkol",
        isCorrect: false,
        wrongPopup: "jangan menghina dek!!",
      },
      {
        id: "q1-c",
        label: "Sayur sayuran",
        isCorrect: false,
        wrongPopup: "apo cubo, itu bae dak tau",
      },
    ],
  },
  {
    id: "q2",
    question: "Apa hobi favorite rofid?",
    options: [
      {
        id: "q2-a",
        label: "Olahraga",
        isCorrect: false,
        wrongPopup: "syudududu",
        wrongSubtext: "hari ini joging aja gak ngajak",
      },
      { id: "q2-b", label: "Nonton", isCorrect: true },
      {
        id: "q2-c",
        label: "Main game",
        isCorrect: false,
        wrongPopup: "kenal dk sih kau ni samo am...",
      },
    ],
  },
  {
    id: "q3",
    question: "Siapa orang favorite rofid?",
    options: [
      { id: "q3-a", label: "Nicaa", isCorrect: true },
      { id: "q3-b", label: "Nisaa", isCorrect: true },
      { id: "q3-c", label: "Cinutttt", isCorrect: true },
    ],
    requireAll: true,
  },
];

interface PixelQuizGateProps {
  onUnlockStory: () => void;
  onTriggerHeart: () => void;
  onUserInteract: () => void;
}

export default function PixelQuizGate({
  onUnlockStory,
  onTriggerHeart,
  onUserInteract,
}: PixelQuizGateProps) {
  const [phase, setPhase] = useState<"intro" | "quiz" | "passed">("intro");
  const [questionIndex, setQuestionIndex] = useState(0);

  // State merah & shake sesaat saat jawaban salah
  const [wrongFlashId, setWrongFlashId] = useState<string | null>(null);
  const [specialPopup, setSpecialPopup] = useState<{
    title: string;
    subtitle?: string;
  } | null>(null);
  const [shakeCount, setShakeCount] = useState(0);

  // State pilihan benar (single atau multi untuk q3)
  const [correctOptionId, setCorrectOptionId] = useState<string | null>(null);
  const [selectedMultiIds, setSelectedMultiIds] = useState<string[]>([]);

  const wrongTimerRef = useRef<number | null>(null);
  const currentQ = QUIZ_QUESTIONS[questionIndex];

  useEffect(() => {
    return () => {
      if (wrongTimerRef.current) {
        window.clearTimeout(wrongTimerRef.current);
      }
    };
  }, []);

  const handleStartQuiz = () => {
    onUserInteract();
    onTriggerHeart();
    setPhase("quiz");
  };

  const handleSelectOption = (option: QuizOption) => {
    onUserInteract();
    if (correctOptionId) return;

    // Jika salah: kotak memerah + treger sesaat lalu balik normal
    if (!option.isCorrect) {
      if (wrongTimerRef.current) {
        window.clearTimeout(wrongTimerRef.current);
      }
      setWrongFlashId(option.id);
      setSpecialPopup(
        option.wrongPopup
          ? { title: option.wrongPopup, subtitle: option.wrongSubtext }
          : null
      );
      setShakeCount((c) => c + 1);

      wrongTimerRef.current = window.setTimeout(() => {
        setWrongFlashId(null);
        setSpecialPopup(null);
      }, 1500);
      return;
    }

    // Jika soal mengharuskan klik semua jawaban (pertanyaan ke-3)
    if (currentQ.requireAll) {
      if (selectedMultiIds.includes(option.id)) return;
      const nextSelected = [...selectedMultiIds, option.id];
      setSelectedMultiIds(nextSelected);
      onTriggerHeart();

      if (nextSelected.length < currentQ.options.length) {
        return;
      }

      // Ketiganya sudah diklik -> lanjut ke halaman lolos
      setCorrectOptionId("all-done");
      window.setTimeout(() => {
        setPhase("passed");
      }, 750);
      return;
    }

    // Soal 1 & 2 (single correct answer)
    setWrongFlashId(null);
    setSpecialPopup(null);
    setCorrectOptionId(option.id);
    onTriggerHeart();

    window.setTimeout(() => {
      setQuestionIndex((idx) => idx + 1);
      setWrongFlashId(null);
      setSpecialPopup(null);
      setCorrectOptionId(null);
      setSelectedMultiIds([]);
    }, 650);
  };

  return (
    <div className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center px-4 pt-5 pb-12 min-h-[100dvh] justify-between">
      {/* Pop-up khusus sesaat untuk pilihan tertentu (Ikan tongkol / Olahraga) */}
      <AnimatePresence>
        {specialPopup && (
          <motion.div
            key={`special-popup-${shakeCount}`}
            initial={{ opacity: 0, scale: 0.75, y: -14 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              x: [0, -8, 8, -6, 6, 0],
            }}
            exit={{ opacity: 0, scale: 0.85, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[86%] max-w-xs pointer-events-none"
          >
            <div className="pixel-box bg-[#FF2E54] text-white px-5 py-3.5 text-center">
              <p className="font-pixel-display text-xs sm:text-sm leading-relaxed">
                {specialPopup.title}
              </p>
              {specialPopup.subtitle && (
                <p className="font-pixel-body mt-1.5 text-xs sm:text-sm font-semibold text-[#FFE0EC]">
                  {specialPopup.subtitle}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Pixel Header */}
      <div className="w-full flex flex-col items-center gap-2">
        <div className="pixel-box-sm bg-white px-4 py-1.5 text-center">
          <span className="font-pixel-ui text-[10px] sm:text-xs tracking-[0.12em] text-[#7A1942] font-bold">
            A LITTLE LOVE TO START YOUR DAY
          </span>
        </div>
        {phase === "quiz" && (
          <p className="font-pixel-ui text-[11px] text-[#A2406A]">
            pertanyaan {questionIndex + 1} dari {QUIZ_QUESTIONS.length} ↓
          </p>
        )}
      </div>

      {/* Main Content */}
      <div className="w-full flex-1 flex flex-col items-center justify-center my-4">
        <AnimatePresence mode="wait">
          {phase === "intro" && (
            <motion.div
              key="quiz-intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="w-full flex flex-col items-center"
            >
              {/* Cutout thinking photo with appearing/disappearing pixel hearts */}
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [0, 1.5, -1.5, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-60 h-64 sm:w-64 sm:h-72 self-end mr-2"
              >
                <PixelSparkle className="w-6 h-6 absolute -left-3 top-6 animate-pulse" />
                <motion.div
                  animate={{
                    opacity: [0, 1, 1, 0],
                    scale: [0.3, 1.18, 1, 0.3],
                    y: [10, -8, -16],
                  }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -left-8 bottom-14"
                >
                  <PixelHeart className="w-8 h-8" />
                </motion.div>
                <motion.div
                  animate={{
                    opacity: [0, 1, 1, 0],
                    scale: [0.35, 1.15, 0.95, 0.25],
                    y: [8, -10, -18],
                  }}
                  transition={{
                    duration: 2.8,
                    delay: 1.1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute right-0 top-4"
                >
                  <PixelHeart className="w-6 h-6" />
                </motion.div>
                <Image
                  src="/photos/1.png"
                  alt="Rofid lagi mikir"
                  fill
                  unoptimized
                  priority
                  className="object-contain object-bottom pixel-sticker"
                />
              </motion.div>

              {/* Big Pixel Pink Text matching Mockup 1 */}
              <div className="w-full mt-2 px-1">
                <h1 className="font-pixel-display text-lg sm:text-xl leading-[1.65] text-[#C82362] pixel-text-outline-white uppercase">
                  SEBELUM LANJUT
                  <br />
                  JAWAB 3
                  <br />
                  PERTANYAAN INI DULU
                  <br />
                  DONGG
                </h1>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleStartQuiz}
                className="pixel-btn mt-7 w-full bg-[#E03A76] text-white py-3.5 px-5 font-pixel-ui text-sm sm:text-base font-bold tracking-wider uppercase cursor-pointer flex items-center justify-center gap-2"
              >
                <span>JAWAB SEKARANG</span>
                <PixelHeart className="w-5 h-5" />
              </motion.button>
            </motion.div>
          )}

          {phase === "quiz" && (
            <motion.div
              key={currentQ.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.28 }}
              className="w-full flex flex-col items-center"
            >
              {/* Thinking cutout */}
              <motion.div
                key={`img-${shakeCount}`}
                animate={
                  wrongFlashId
                    ? { x: [0, -8, 8, -6, 6, 0] }
                    : { y: [0, -5, 0] }
                }
                transition={
                  wrongFlashId
                    ? { duration: 0.35 }
                    : { duration: 3, repeat: Infinity, ease: "easeInOut" }
                }
                className="relative w-52 h-56 sm:w-56 sm:h-60 mb-3"
              >
                <motion.div
                  animate={{
                    opacity: [0, 1, 1, 0],
                    scale: [0.3, 1.2, 1, 0.3],
                    y: [10, -8, -18],
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -left-4 top-6"
                >
                  <PixelHeart className="w-7 h-7" />
                </motion.div>
                <motion.div
                  animate={{
                    opacity: [0, 1, 1, 0],
                    scale: [0.3, 1.15, 0.95, 0.3],
                    y: [8, -10, -18],
                  }}
                  transition={{
                    duration: 2.8,
                    delay: 1.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -right-3 bottom-8"
                >
                  <PixelHeart className="w-6 h-6" />
                </motion.div>
                <Image
                  src="/photos/1.png"
                  alt="Rofid nunggu jawaban Nisa"
                  fill
                  unoptimized
                  priority
                  className="object-contain object-bottom pixel-sticker"
                />
              </motion.div>

              {/* Question Box (Solid Magenta-Pink like Mockup 2) */}
              <motion.div
                key={`qbox-${shakeCount}`}
                animate={
                  wrongFlashId
                    ? { x: [0, -6, 6, -4, 4, 0] }
                    : { x: 0 }
                }
                transition={{ duration: 0.35 }}
                className="pixel-box w-full bg-[#E03A76] px-5 py-4 text-left"
              >
                <p className="font-pixel-ui text-[10px] uppercase tracking-widest text-[#FFE0EC] mb-1">
                  SOAL #{questionIndex + 1}
                </p>
                <h2 className="font-pixel-body text-xl sm:text-2xl font-bold text-white leading-snug">
                  {currentQ.question}
                </h2>
              </motion.div>

              {/* Multiple Choice Answer Boxes */}
              <div className="w-full mt-4 flex flex-col gap-3">
                {currentQ.options.map((opt, idx) => {
                  const isFlashingWrong = wrongFlashId === opt.id;
                  const isSelectedMulti = selectedMultiIds.includes(opt.id);
                  const isCorrect =
                    correctOptionId === opt.id ||
                    correctOptionId === "all-done" ||
                    isSelectedMulti;
                  const letter = String.fromCharCode(65 + idx);

                  return (
                    <motion.button
                      key={`${opt.id}-${isFlashingWrong ? shakeCount : 0}`}
                      type="button"
                      onClick={() => handleSelectOption(opt)}
                      animate={
                        isFlashingWrong
                          ? { x: [0, -14, 14, -12, 12, -8, 8, -4, 4, 0] }
                          : isCorrect
                            ? { scale: [1, 1.04, 1] }
                            : { x: 0 }
                      }
                      transition={{ duration: 0.45 }}
                      className={`pixel-btn w-full px-4 py-3 text-left font-pixel-ui text-sm sm:text-base font-bold flex items-center justify-between cursor-pointer transition-colors ${
                        isCorrect
                          ? "bg-[#4ADE80] text-[#14532D]"
                          : isFlashingWrong
                            ? "bg-[#FF2E54] text-white"
                            : "bg-white text-[#7A1942] hover:bg-[#FFE6F0]"
                      }`}
                    >
                      <span>
                        {letter}. {opt.label}
                      </span>
                      <span className="text-xs">
                        {isCorrect ? "✓" : isFlashingWrong ? "✗" : "→"}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {phase === "passed" && (
            <motion.div
              key="quiz-passed"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="w-full flex flex-col items-center text-center"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="relative w-56 h-60 mb-3"
              >
                <PixelSparkle className="w-7 h-7 absolute left-0 top-4" />
                <PixelSparkle className="w-7 h-7 absolute right-0 top-10" />
                <Image
                  src="/photos/15.png"
                  alt="Rofid seneng banget!"
                  fill
                  unoptimized
                  className="object-contain object-bottom pixel-sticker"
                />
              </motion.div>

              <div className="pixel-box w-full bg-white p-5">
                <p className="font-pixel-ui text-xs text-[#E03A76] font-bold">
                  ★ NILAI: 100 / 100 ★
                </p>
                <h2 className="font-pixel-display mt-2 text-base sm:text-lg leading-relaxed text-[#7A1942]">
                  WOWOW kok gg nian sihhh cewek ropid kooo 🔥💖
                </h2>
                <p className="font-pixel-body mt-2 text-base font-semibold text-[#6D2143]">
                  Sekarang siapin jari buat scroll pelan-pelan yaa 💖
                </p>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    onUserInteract();
                    onTriggerHeart();
                    onUnlockStory();
                  }}
                  className="pixel-btn mt-5 w-full bg-[#E03A76] text-white py-3.5 px-4 font-pixel-ui text-xs sm:text-sm font-bold uppercase cursor-pointer"
                >
                  BUKA PESAN PAGI DARI ROPID 💌
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer note */}
      <p className="font-pixel-ui text-[10px] text-[#B26787] text-center">
        KHUSUS BUAT NICAAA / NISAA / CINUTTTT ♥
      </p>
    </div>
  );
}
