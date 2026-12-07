"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import AnimatedRofidFace from "@/components/AnimatedRofidFace";
import { BlueHeart } from "@/components/BlueArt";

interface QuizOption {
  id: string;
  label: string;
  isCorrect: boolean;
  wrongPopup?: string;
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
    question: "kegiatan paling di sukai rofid adalah",
    options: [
      { id: "q1-a", label: "mencintai nisa", isCorrect: true },
      { id: "q1-b", label: "menyayangi nisa", isCorrect: true },
      { id: "q1-c", label: "mengidolakan nisa", isCorrect: true },
    ],
    requireAll: true,
  },
  {
    id: "q2",
    question: "olahraga kesukaan rofid adalah",
    options: [
      { id: "q2-a", label: "bola", isCorrect: false },
      { id: "q2-b", label: "basket", isCorrect: false },
      { id: "q2-c", label: "mimpiin nisa", isCorrect: true },
    ],
  },
  {
    id: "q3",
    question: "makanan paling rofid gak suka adalah",
    options: [
      {
        id: "q3-a",
        label: "masakan nisa",
        isCorrect: false,
        wrongPopup: "WOII IKO PALING ENAK, ROFID SUKO!!!",
      },
      { id: "q3-b", label: "ikan tongkol", isCorrect: true },
      { id: "q3-c", label: "gacoan", isCorrect: false },
    ],
  },
];

interface BlueQuizGateProps {
  onUnlockStory: () => void;
  onTriggerHeart: () => void;
  onUserInteract: () => void;
}

export default function BlueQuizGate({
  onUnlockStory,
  onTriggerHeart,
  onUserInteract,
}: BlueQuizGateProps) {
  const [phase, setPhase] = useState<"intro" | "quiz" | "passed">("intro");
  const [questionIndex, setQuestionIndex] = useState(0);

  const [wrongFlashId, setWrongFlashId] = useState<string | null>(null);
  const [specialPopup, setSpecialPopup] = useState<string | null>(null);
  const [shakeCount, setShakeCount] = useState(0);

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

    if (!option.isCorrect) {
      if (wrongTimerRef.current) {
        window.clearTimeout(wrongTimerRef.current);
      }
      setWrongFlashId(option.id);
      setSpecialPopup(option.wrongPopup ?? null);
      setShakeCount((c) => c + 1);

      wrongTimerRef.current = window.setTimeout(() => {
        setWrongFlashId(null);
        setSpecialPopup(null);
      }, 1500);
      return;
    }

    if (currentQ.requireAll) {
      if (selectedMultiIds.includes(option.id)) return;
      const nextSelected = [...selectedMultiIds, option.id];
      setSelectedMultiIds(nextSelected);
      onTriggerHeart();

      if (nextSelected.length < currentQ.options.length) {
        return;
      }

      setCorrectOptionId("all-done");
      window.setTimeout(() => {
        if (questionIndex < QUIZ_QUESTIONS.length - 1) {
          setQuestionIndex((idx) => idx + 1);
          setWrongFlashId(null);
          setSpecialPopup(null);
          setCorrectOptionId(null);
          setSelectedMultiIds([]);
        } else {
          setPhase("passed");
        }
      }, 750);
      return;
    }

    setWrongFlashId(null);
    setSpecialPopup(null);
    setCorrectOptionId(option.id);
    onTriggerHeart();

    window.setTimeout(() => {
      if (questionIndex < QUIZ_QUESTIONS.length - 1) {
        setQuestionIndex((idx) => idx + 1);
        setWrongFlashId(null);
        setSpecialPopup(null);
        setCorrectOptionId(null);
        setSelectedMultiIds([]);
      } else {
        setPhase("passed");
      }
    }, 650);
  };

  return (
    <div className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center px-4 pt-5 pb-12 min-h-[100dvh] justify-between">
      {/* Pop-up khusus hanya jika opsi punya wrongPopup */}
      <AnimatePresence>
        {specialPopup && (
          <motion.div
            key={`special-popup-${shakeCount}`}
            initial={{ opacity: 0, scale: 0.75, y: -14 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              x: [0, -10, 10, -7, 7, 0],
            }}
            exit={{ opacity: 0, scale: 0.85, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[88%] max-w-xs pointer-events-none"
          >
            <div className="rounded-3xl bg-[#EF4444] border-2 border-white text-white px-5 py-3.5 text-center shadow-[0_14px_30px_-8px_rgba(239,68,68,0.65)]">
              <p className="font-display text-sm sm:text-base font-bold leading-snug">
                {specialPopup}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Glass Header */}
      <div className="w-full flex flex-col items-center gap-2">
        <div className="blue-glass-pill px-4 py-1.5 text-center">
          <span className="text-xs font-bold tracking-wider text-[#1D4ED8] uppercase">
            A Little Love To Start Your Day 💙
          </span>
        </div>
        {phase === "quiz" && (
          <p className="text-xs font-semibold text-[#2563EB]">
            Pertanyaan {questionIndex + 1} dari {QUIZ_QUESTIONS.length}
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
              className="w-full flex flex-col items-center text-center"
            >
              <AnimatedRofidFace
                photos={["/photos/1.png", "/photos/17.png", "/photos/8.png"]}
                alt="Rofid lagi mikir lucu"
                mode="wiggle"
                swapIntervalMs={1600}
                sizeClass="w-56 h-60 sm:w-64 sm:h-68"
                orbitPhotos={["/photos/2.png", "/photos/15.png"]}
                onTapBoost={onTriggerHeart}
                priority
              />

              <div className="blue-glass-card mt-3 w-full p-6">
                <h1 className="font-display text-2xl sm:text-3xl font-bold leading-snug text-[#1E3A8A]">
                  Sebelum lanjut, jawab 3 pertanyaan ini dulu dongg! 💙
                </h1>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleStartQuiz}
                  className="blue-bubble-btn mt-5 w-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] text-white py-3.5 px-5 font-display text-base sm:text-lg font-bold shadow-[0_6px_0_#1E40AF] cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Jawab Sekarang</span>
                  <BlueHeart className="w-5 h-5" />
                </motion.button>
              </div>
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
              <motion.div
                key={`face-shake-${shakeCount}`}
                animate={
                  wrongFlashId ? { x: [0, -10, 10, -7, 7, 0] } : { x: 0 }
                }
                transition={{ duration: 0.35 }}
                className="mb-2"
              >
                <AnimatedRofidFace
                  photos={["/photos/1.png", "/photos/6.png", "/photos/17.png"]}
                  alt="Rofid nunggu jawaban Nisa"
                  mode="jump"
                  swapIntervalMs={1800}
                  sizeClass="w-48 h-52 sm:w-52 sm:h-56"
                  onTapBoost={onTriggerHeart}
                  priority
                />
              </motion.div>

              {/* Question Card */}
              <motion.div
                key={`qbox-${shakeCount}`}
                animate={
                  wrongFlashId ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }
                }
                transition={{ duration: 0.35 }}
                className="w-full rounded-[26px] bg-gradient-to-br from-[#2563EB] to-[#0284C7] px-5 py-4 text-left shadow-[0_12px_28px_-10px_rgba(37,99,235,0.55)] border-2 border-white/70"
              >
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#BAE6FD] mb-1">
                  Soal #{questionIndex + 1}
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                  {currentQ.question}
                </h2>
              </motion.div>

              {/* Multiple Choice Buttons */}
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
                      className={`blue-bubble-btn w-full px-5 py-3.5 text-left font-semibold text-base flex items-center justify-between cursor-pointer border-2 ${
                        isCorrect
                          ? "bg-[#22C55E] border-[#15803D] text-white shadow-[0_5px_0_#15803D]"
                          : isFlashingWrong
                            ? "bg-[#EF4444] border-[#B91C1C] text-white shadow-[0_5px_0_#B91C1C]"
                            : "bg-white/95 border-[#BFDBFE] text-[#1E3A8A] shadow-[0_5px_0_#93C5FD] hover:bg-[#EFF6FF]"
                      }`}
                    >
                      <span>
                        {letter}. {opt.label}
                      </span>
                      <span className="text-sm font-bold">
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
              <AnimatedRofidFace
                photos={["/photos/15.png", "/photos/18.png", "/photos/2.png"]}
                alt="Rofid seneng banget!"
                mode="party"
                swapIntervalMs={1100}
                sizeClass="w-52 h-56 sm:w-56 sm:h-60"
                orbitPhotos={["/photos/11.png", "/photos/3.png"]}
                onTapBoost={onTriggerHeart}
              />

              <div className="blue-glass-card mt-3 w-full p-6">
                <span className="inline-block rounded-full bg-[#DBEAFE] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
                  ★ NILAI: 100 / 100 ★
                </span>
                <h2 className="font-display mt-3 text-2xl sm:text-3xl font-bold leading-snug text-[#1E3A8A]">
                  keren jugo tino ni dakk 💙🔥
                </h2>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    onUserInteract();
                    onTriggerHeart();
                    onUnlockStory();
                  }}
                  className="blue-bubble-btn mt-5 w-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] text-white py-3.5 px-4 font-display text-base font-bold shadow-[0_6px_0_#1E40AF] cursor-pointer"
                >
                  Buka Pesan Pagi Dari Rofid 💌
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="text-xs font-semibold text-[#3B82F6] text-center">
        Khusus buat Nicaa / Nisaa / Cinutttt 💙
      </p>
    </div>
  );
}
