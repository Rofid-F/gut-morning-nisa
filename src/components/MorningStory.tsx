"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircleHeart,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { AnimationStyle, Slide } from "@/types/morning";

interface MorningStoryProps {
  slides: Slide[];
  onTriggerHeart: () => void;
  onContinueToQuestions: () => void;
}

function getPhotoMotion(style: AnimationStyle) {
  switch (style) {
    case "heart":
      return {
        initial: { opacity: 0, scale: 0.84, y: 24 },
        animate: {
          opacity: 1,
          scale: [0.84, 1.03, 1],
          y: 0,
          transition: { duration: 0.65, ease: "easeOut" as const },
        },
        exit: { opacity: 0, scale: 0.92, y: -16, transition: { duration: 0.3 } },
      };
    case "zoom":
      return {
        initial: { opacity: 0, scale: 1.12 },
        animate: {
          opacity: 1,
          scale: 1,
          transition: { duration: 0.85, ease: "easeOut" as const },
        },
        exit: { opacity: 0, scale: 0.96, transition: { duration: 0.3 } },
      };
    case "slide":
      return {
        initial: { opacity: 0, x: 56 },
        animate: {
          opacity: 1,
          x: 0,
          transition: { type: "spring" as const, stiffness: 220, damping: 24 },
        },
        exit: { opacity: 0, x: -56, transition: { duration: 0.25 } },
      };
    case "polaroid":
    default:
      return {
        initial: { opacity: 0, y: 28, rotate: -4, scale: 0.94 },
        animate: {
          opacity: 1,
          y: 0,
          rotate: -1.5,
          scale: 1,
          transition: { type: "spring" as const, stiffness: 200, damping: 20 },
        },
        exit: {
          opacity: 0,
          y: -20,
          rotate: 2.5,
          scale: 0.95,
          transition: { duration: 0.28 },
        },
      };
  }
}

export default function MorningStory({
  slides,
  onTriggerHeart,
  onContinueToQuestions,
}: MorningStoryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loveCount, setLoveCount] = useState(0);

  const safeIndex = Math.min(currentIndex, Math.max(slides.length - 1, 0));
  const activeSlide = slides[safeIndex];
  const durationMs = activeSlide?.duration_ms || 5000;

  const goNext = useCallback(() => {
    setProgress(0);
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goPrev = useCallback(() => {
    setProgress(0);
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const handleSelectSlide = (index: number) => {
    setProgress(0);
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;

    const tickMs = 50;
    const step = (tickMs / durationMs) * 100;

    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setCurrentIndex((idx) => (idx + 1) % slides.length);
          return 0;
        }
        return prev + step;
      });
    }, tickMs);

    return () => window.clearInterval(interval);
  }, [isPaused, durationMs, slides.length, safeIndex]);

  if (!activeSlide) {
    return null;
  }

  const photoMotion = getPhotoMotion(activeSlide.animation_style);
  const words = activeSlide.title.split(" ").filter(Boolean);

  return (
    <div className="w-full max-w-md mx-auto flex flex-col gap-4">
      {/* Story Progress Bars */}
      <div className="flex items-center gap-1.5 px-1">
        {slides.map((slide, idx) => {
          const widthPct =
            idx < safeIndex ? 100 : idx === safeIndex ? progress : 0;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => handleSelectSlide(idx)}
              aria-label={`Lihat slide ${idx + 1}`}
              className="h-1.5 flex-1 rounded-full bg-[#E8D5CB] overflow-hidden cursor-pointer"
            >
              <div
                style={{ width: `${widthPct}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#F4A259] to-[#E8636A] transition-[width] duration-75"
              />
            </button>
          );
        })}
      </div>

      {/* Top Controls Row */}
      <div className="flex items-center justify-between px-1">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 backdrop-blur px-3 py-1 text-xs font-medium text-[#7A544A] shadow-xs border border-[#F3DFD4]">
          <Sparkles className="w-3.5 h-3.5 text-[#F4A259]" />
          Foto {safeIndex + 1} dari {slides.length}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Lanjutkan slideshow" : "Jeda slideshow"}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-[#5E3E37] shadow-xs border border-[#F3DFD4] hover:bg-white transition cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5 text-[#E8636A]" />
                Play
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5 text-[#E8636A]" />
                Jeda
              </>
            )}
          </button>
        </div>
      </div>

      {/* Polaroid Animated Card */}
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={photoMotion.initial}
            animate={photoMotion.animate}
            exit={photoMotion.exit}
            className="relative rounded-[28px] bg-white p-3.5 pb-5 shadow-[0_20px_50px_-15px_rgba(209,112,92,0.28)] border border-[#F8E7DE]"
          >
            {/* Photo container */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[#FFF4EB]">
              <motion.div
                className="relative h-full w-full"
                animate={
                  activeSlide.animation_style === "zoom"
                    ? { scale: [1, 1.07] }
                    : { scale: 1 }
                }
                transition={{
                  duration: Math.max(durationMs / 1000, 3),
                  ease: "easeOut",
                }}
              >
                <Image
                  src={activeSlide.image_url}
                  alt={activeSlide.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 92vw, 420px"
                  className="object-cover"
                  priority
                />
              </motion.div>

              {/* Soft bottom gradient */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

              {/* Heart animation badge for 'heart' style */}
              {activeSlide.animation_style === "heart" && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: [0, 1.2, 1],
                    opacity: 1,
                    y: [0, -6, 0],
                  }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    repeatDelay: 1.2,
                  }}
                  className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-md text-[#E8636A]"
                >
                  <Heart className="w-5 h-5 fill-[#E8636A]" />
                </motion.div>
              )}

              {/* Tap zones for quick prev/next */}
              {slides.length > 1 && (
                <div className="absolute inset-0 grid grid-cols-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Foto sebelumnya"
                    className="h-full w-full cursor-pointer opacity-0"
                  />
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Foto berikutnya"
                    className="h-full w-full cursor-pointer opacity-0"
                  />
                </div>
              )}
            </div>

            {/* Animated Greeting Text */}
            <div className="mt-4 px-2 text-center">
              {activeSlide.subtitle && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12, duration: 0.35 }}
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E8636A]"
                >
                  {activeSlide.subtitle}
                </motion.p>
              )}

              <h2 className="font-display mt-1.5 text-2xl sm:text-3xl font-bold text-[#2E1F1B] leading-tight flex flex-wrap justify-center gap-x-2">
                {words.map((word, index) => (
                  <motion.span
                    key={`${activeSlide.id}-${word}-${index}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.18 + index * 0.08,
                      type: "spring",
                      stiffness: 240,
                      damping: 20,
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </h2>

              {activeSlide.caption && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.34, duration: 0.4 }}
                  className="mt-2 text-sm leading-relaxed text-[#6E4F47]"
                >
                  {activeSlide.caption}
                </motion.p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation & Love Action */}
      <div className="flex items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={goPrev}
          disabled={slides.length <= 1}
          aria-label="Slide sebelumnya"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 border border-[#F2DDD3] text-[#5C3D35] shadow-xs hover:bg-white disabled:opacity-40 transition cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            setLoveCount((c) => c + 1);
            onTriggerHeart();
          }}
          className="inline-flex flex-1 items-center justify-center gap-2 h-11 rounded-full bg-white/95 border border-[#F5D0D2] px-4 text-sm font-semibold text-[#D64B56] shadow-xs hover:bg-[#FFF5F5] transition cursor-pointer"
        >
          <Heart className="w-4 h-4 fill-[#E8636A] text-[#E8636A]" />
          Kirim Love {loveCount > 0 ? `(${loveCount})` : ""}
        </motion.button>

        <button
          type="button"
          onClick={goNext}
          disabled={slides.length <= 1}
          aria-label="Slide berikutnya"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 border border-[#F2DDD3] text-[#5C3D35] shadow-xs hover:bg-white disabled:opacity-40 transition cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* CTA to Question Flow */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        onClick={onContinueToQuestions}
        className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#E8636A] to-[#F49359] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_24px_-10px_rgba(232,99,106,0.65)] hover:brightness-105 transition cursor-pointer"
      >
        <MessageCircleHeart className="w-5 h-5" />
        Jawab Pertanyaan Pagi Ini 💌
      </motion.button>
    </div>
  );
}
