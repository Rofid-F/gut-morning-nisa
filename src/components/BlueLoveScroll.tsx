"use client";

import { motion, useInView, useScroll, useSpring } from "framer-motion";
import {
  Check,
  Loader2,
  LockKeyhole,
  Pause,
  Play,
  RotateCcw,
  Send,
  Upload,
  Volume2,
  VolumeX,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import AnimatedRofidFace from "@/components/AnimatedRofidFace";
import {
  BlueCamera,
  BlueCrown,
  BlueEarth,
  BlueNote,
  BluePlanet,
  BlueSparkle,
} from "@/components/BlueArt";

interface BlueLoveScrollProps {
  isPlayingMusic: boolean;
  musicBlocked: boolean;
  onReachFinale: () => void;
  onToggleMusic: () => void;
  onTriggerHeart: () => void;
  onReplayAll: () => void;
}

const UNIVERSE_STARS = [
  { id: 1, left: "10%", top: "14%", delay: 0 },
  { id: 2, left: "26%", top: "24%", delay: 0.4 },
  { id: 3, left: "78%", top: "16%", delay: 0.8 },
  { id: 4, left: "86%", top: "40%", delay: 0.2 },
  { id: 5, left: "16%", top: "68%", delay: 1.1 },
  { id: 6, left: "72%", top: "74%", delay: 0.6 },
];

export default function BlueLoveScroll({
  isPlayingMusic,
  musicBlocked,
  onReachFinale,
  onToggleMusic,
  onTriggerHeart,
  onReplayAll,
}: BlueLoveScrollProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  // Scene 5: Jawaban Nisa mau ngapain aja hari ini
  const [planText, setPlanText] = useState("");
  const [savedPlanText, setSavedPlanText] = useState("");
  const [savingPlan, setSavingPlan] = useState(false);
  const [planStatus, setPlanStatus] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  // Scene 11: Upload PAP Nisa
  const [papFile, setPapFile] = useState<File | null>(null);
  const [papPreviewUrl, setPapPreviewUrl] = useState<string | null>(null);
  const [uploadingPap, setUploadingPap] = useState(false);
  const [papSent, setPapSent] = useState(false);
  const [papStatus, setPapStatus] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  // Scene 13 Finale intersection trigger
  const finaleRef = useRef<HTMLElement | null>(null);
  const isFinaleInView = useInView(finaleRef, { amount: 0.4, once: true });

  useEffect(() => {
    if (isFinaleInView) {
      onReachFinale();
    }
  }, [isFinaleInView, onReachFinale]);

  useEffect(() => {
    return () => {
      if (papPreviewUrl) {
        URL.revokeObjectURL(papPreviewUrl);
      }
    };
  }, [papPreviewUrl]);

  const handleSubmitPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    setPlanStatus(null);
    const trimmed = planText.trim();
    if (!trimmed) {
      setPlanStatus({
        type: "err",
        text: "Tulis dulu dong rencana kamu hari ini gembelll 😜",
      });
      return;
    }

    setSavingPlan(true);
    try {
      const res = await fetch("/api/answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mood: "Rencana Hari Ini 📝",
          answers: [
            {
              question_text: "haiii gembelll kamu hari ini mau ngapain ajaaa?",
              answer_text: trimmed,
              mood: "Rencana Hari Ini 📝",
            },
          ],
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPlanStatus({
          type: "err",
          text: data.error || "Gagal ngirim jawaban.",
        });
        return;
      }

      setSavedPlanText(trimmed);
      onTriggerHeart();
      setPlanStatus({
        type: "ok",
        text: data.isDemoMode
          ? "Tercatat di mode pratinjau! 💙 (Hubungkan Supabase agar tersimpan permanen)"
          : "Yeayy udah kekirim ke Rofid! Sekarang scroll ke bawah yaa 💙",
      });
    } catch {
      setPlanStatus({
        type: "err",
        text: "Koneksi error nih, coba kirim lagi yaa!",
      });
    } finally {
      setSavingPlan(false);
    }
  };

  const handleSelectPapFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (papPreviewUrl) {
      URL.revokeObjectURL(papPreviewUrl);
    }
    setPapFile(file);
    setPapPreviewUrl(URL.createObjectURL(file));
    setPapStatus(null);
  };

  const handleSubmitPap = async (e: React.FormEvent) => {
    e.preventDefault();
    setPapStatus(null);
    if (!papFile) {
      setPapStatus({
        type: "err",
        text: "Pilih foto PAP kamu dulu dong cantikkk 🥺📸",
      });
      return;
    }

    setUploadingPap(true);
    try {
      const formData = new FormData();
      formData.append("file", papFile);

      const res = await fetch("/api/pap", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setPapStatus({
          type: "err",
          text: data.error || "Gagal kirim PAP.",
        });
        return;
      }

      setPapSent(true);
      onTriggerHeart();
      setPapStatus({
        type: "ok",
        text: data.isDemoMode
          ? "PAP cantik diterima di Demo Mode! 💙 (Hubungkan Supabase agar Rofid bisa lihat)"
          : "PAP CANTIK KAMU UDAH MASUK KE ROPID!! MAKACIHHH 💙📸",
      });
    } catch {
      setPapStatus({
        type: "err",
        text: "Gagal upload foto PAP, coba ulang ya!",
      });
    } finally {
      setUploadingPap(false);
    }
  };

  return (
    <div className="relative z-10 w-full">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1.5 origin-left bg-gradient-to-r from-[#38BDF8] via-[#2563EB] to-[#1D4ED8] z-50"
      />

      {/* Sticky Top Header */}
      <header className="sticky top-2 z-40 mx-auto max-w-md px-3 pt-2 flex items-center justify-between gap-2">
        <div className="blue-glass-pill px-3.5 py-1.5">
          <span className="text-[11px] font-bold tracking-wider text-[#1D4ED8] uppercase">
            A Little Love To Start Your Day 💙
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleMusic}
          className={`blue-bubble-btn px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 cursor-pointer border-2 ${
            isPlayingMusic
              ? "bg-[#2563EB] border-[#1E40AF] text-white shadow-[0_4px_0_#1E40AF]"
              : "bg-white/95 border-[#BFDBFE] text-[#1E3A8A] shadow-[0_4px_0_#93C5FD]"
          }`}
          aria-label={isPlayingMusic ? "Jeda lagu" : "Putar lagu"}
        >
          {isPlayingMusic ? (
            <>
              <Volume2 className="w-3.5 h-3.5 animate-pulse" />
              <span>ON</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5" />
              <span>Lagu</span>
            </>
          )}
        </button>
      </header>

      <div className="mx-auto max-w-md px-4 pb-16 flex flex-col">
        {/* Scroll & tap hint */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 mb-2 text-center"
        >
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="inline-block text-xs font-semibold text-[#2563EB]"
          >
            scroll pelan-pelan (klik muka ropid biar salto!) ↓
          </motion.span>
        </motion.div>

        {/* SCENE 1: SELAMAT PAGIIIII (Lompat-lompat & ganti ekspresi) */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="min-h-[84dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="mb-4"
            >
              <span className="inline-block rounded-full bg-[#DBEAFE] px-3.5 py-1 text-xs font-bold text-[#1D4ED8] mb-2">
                ☀️ Good Morning Sunshine
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1D4ED8] sky-title-glow">
                SELAMAT PAGIIIII !! ☀️
              </h2>
            </motion.div>

            <AnimatedRofidFace
              photos={["/photos/2.png", "/photos/6.png", "/photos/15.png"]}
              alt="Rofid senyum selamat pagi"
              mode="jump"
              swapIntervalMs={1500}
              sizeClass="w-72 h-80 sm:w-80 sm:h-88"
              onTapBoost={onTriggerHeart}
              priority
            />
          </div>
        </motion.section>

        {/* SCENE 2: SAYANGKUUU / MY LOVE (Mutar-mutar + mini Rofid orbit) */}
        <motion.section
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="min-h-[84dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: -20, rotate: -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: -1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="mb-4"
            >
              <span className="font-display inline-block rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#38BDF8] px-5 py-1.5 text-2xl sm:text-3xl font-bold text-white shadow-md">
                MY LOVE 💙
              </span>
              <p className="font-display mt-2 text-2xl font-bold text-[#1E3A8A] sky-title-glow">
                SAYANGKUUU 🫶
              </p>
            </motion.div>

            <AnimatedRofidFace
              photos={["/photos/3.png", "/photos/11.png"]}
              alt="Rofid handsign love"
              mode="spin"
              swapIntervalMs={2000}
              sizeClass="w-60 h-68 sm:w-68 sm:h-76"
              orbitPhotos={["/photos/18.png", "/photos/12.png"]}
              onTapBoost={onTriggerHeart}
            />
          </div>
        </motion.section>

        {/* SCENE 3: DUNIAKU + BUMI BERPUTAR */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="min-h-[84dvh] flex flex-col justify-center py-8"
        >
          <div className="relative flex flex-col items-center">
            <motion.h2
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              className="font-display text-3xl sm:text-4xl font-bold text-[#0284C7] sky-title-glow text-center mb-3"
            >
              DUNIAKU 🌍✨
            </motion.h2>

            {/* Spinning & floating Earth above Rofid's open hands */}
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 360] }}
              transition={{
                y: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 10, repeat: Infinity, ease: "linear" },
              }}
              className="relative z-20 -mb-12 flex items-center justify-center"
            >
              <BlueEarth className="w-28 h-28 sm:w-32 sm:h-32 drop-shadow-[0_10px_18px_rgba(14,165,233,0.4)]" />
            </motion.div>

            <AnimatedRofidFace
              photos={["/photos/4.png"]}
              alt="Rofid mengangkat duniaku"
              mode="float"
              sizeClass="w-72 h-80 sm:w-80 sm:h-88"
              onTapBoost={onTriggerHeart}
            />
          </div>
        </motion.section>

        {/* SCENE 4: SEMESTAKU + GALAKSI BIRU */}
        <motion.section
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="min-h-[86dvh] flex flex-col justify-center py-8"
        >
          <div className="relative overflow-hidden rounded-[32px] border-2 border-[#93C5FD] bg-gradient-to-b from-[#0B1D4D] via-[#1E3A8A] to-[#0284C7] p-6 pt-7 shadow-[0_22px_50px_-14px_rgba(30,58,138,0.55)]">
            {UNIVERSE_STARS.map((star) => (
              <motion.div
                key={star.id}
                style={{ left: star.left, top: star.top }}
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.7, 1.25, 0.7] }}
                transition={{
                  duration: 1.8,
                  delay: star.delay,
                  repeat: Infinity,
                }}
                className="absolute"
              >
                <BlueSparkle className="w-5 h-5" />
              </motion.div>
            ))}

            <motion.div
              animate={{ y: [0, -10, 0], rotate: [-6, 6, -6] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-4 top-12 z-10"
            >
              <BluePlanet className="w-24 h-20" />
            </motion.div>

            <h2 className="font-display relative z-20 text-center text-3xl font-bold text-[#FEF08A] drop-shadow-md">
              SEMESTAKU 🌌🪐
            </h2>

            <div className="mt-4 flex justify-center">
              <AnimatedRofidFace
                photos={["/photos/5.png"]}
                alt="Rofid merentangkan tangan untuk semestaku"
                mode="float"
                sizeClass="w-68 h-72 sm:w-76 sm:h-80"
                onTapBoost={onTriggerHeart}
              />
            </div>
          </div>
        </motion.section>

        {/* SCENE 5: HAIII GEMBELLL KAMU HARI INI MAU NGAPAIN AJAAA? */}
        <motion.section
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="min-h-[88dvh] flex flex-col justify-center py-8"
        >
          <div className="relative flex flex-col items-center">
            <div className="-mb-5 z-10">
              <AnimatedRofidFace
                photos={["/photos/6.png", "/photos/1.png"]}
                alt="Rofid nanya ke gembelll"
                mode="wiggle"
                swapIntervalMs={1900}
                sizeClass="w-56 h-60 sm:w-64 sm:h-68"
                onTapBoost={onTriggerHeart}
              />
            </div>

            <form
              onSubmit={handleSubmitPlan}
              className="blue-glass-card w-full p-5 sm:p-6 z-20"
            >
              <div className="rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-4 py-3 text-white mb-4 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#BAE6FD]">
                  Pertanyaan Untuk Gembelll 💌
                </p>
                <h3 className="font-display mt-1 text-xl font-bold leading-snug">
                  haiii gembelll kamu hari ini mau ngapain ajaaa? 🥺✨
                </h3>
              </div>

              <textarea
                rows={4}
                value={planText}
                onChange={(e) => setPlanText(e.target.value)}
                placeholder="Ceritain semua kegiatan kamu hari ini di sini yaa..."
                className="w-full rounded-2xl border-2 border-[#BFDBFE] bg-[#F8FBFF] p-3.5 text-sm sm:text-base text-[#0F2A5F] placeholder:text-[#7FA4D4] focus:border-[#2563EB] focus:bg-white focus:outline-none resize-none"
              />

              {planStatus && (
                <p
                  className={`mt-2.5 text-sm font-bold ${
                    planStatus.type === "ok"
                      ? "text-[#15803D]"
                      : "text-[#DC2626]"
                  }`}
                >
                  {planStatus.text}
                </p>
              )}

              <button
                type="submit"
                disabled={savingPlan}
                className="blue-bubble-btn mt-4 w-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] text-white py-3.5 px-4 font-display text-sm sm:text-base font-bold shadow-[0_5px_0_#1E40AF] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-65"
              >
                {savingPlan ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Mengirim...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    {savedPlanText
                      ? "Update Jawaban ke Ropid 💙"
                      : "Kirim Jawaban ke Ropid 💌"}
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.section>

        {/* SCENE 6: WAHHH LUMAYAN BANYAK YAAA */}
        <motion.section
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 200, damping: 16 }}
          className="min-h-[80dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center text-center">
            <div className="blue-glass-card px-6 py-4 max-w-sm mb-3">
              <h2 className="font-display text-xl sm:text-2xl font-bold leading-snug text-[#1D4ED8]">
                WAHHH LUMAYAN BANYAK YAAA!! 😱
              </h2>
              {savedPlanText && (
                <p className="mt-2 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] px-3 py-2 text-sm font-semibold text-[#1E3A8A]">
                  &ldquo;{savedPlanText}&rdquo;
                </p>
              )}
            </div>

            <AnimatedRofidFace
              photos={["/photos/7.png", "/photos/19.png"]}
              alt="Rofid kaget pegang pipi"
              mode="shock"
              swapIntervalMs={1500}
              sizeClass="w-72 h-80 sm:w-80 sm:h-88"
              onTapBoost={onTriggerHeart}
            />
          </div>
        </motion.section>

        {/* SCENE 7: TAPII TENANGG */}
        <motion.section
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="min-h-[78dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center">
            <div className="blue-glass-pill px-6 py-3 mb-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1E3A8A]">
                TAPII TENANGG... 😌✨
              </h2>
            </div>

            <AnimatedRofidFace
              photos={["/photos/10.png", "/photos/17.png"]}
              alt="Rofid tatapan tenang"
              mode="spin"
              swapIntervalMs={2100}
              sizeClass="w-64 h-72 sm:w-72 sm:h-80"
              onTapBoost={onTriggerHeart}
            />
          </div>
        </motion.section>

        {/* SCENE 8: MEEEE ROPIDI PALING GANTENG, BAIK, SOPAN, SOLEHHHHH */}
        <motion.section
          initial={{ opacity: 0, scale: 0.88 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ type: "spring", stiffness: 180 }}
          className="min-h-[90dvh] flex flex-col justify-center py-8"
        >
          <div className="blue-glass-card bg-gradient-to-b from-[#DBEAFE]/90 via-white/95 to-[#FEF9C3]/85 p-5 sm:p-6 flex flex-col items-center text-center relative overflow-hidden">
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [-5, 5, -5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="z-20 -mb-2"
            >
              <BlueCrown className="w-16 h-12" />
            </motion.div>

            <AnimatedRofidFace
              photos={["/photos/15.png", "/photos/2.png", "/photos/11.png"]}
              alt="Ropidi paling ganteng sedunia"
              mode="party"
              swapIntervalMs={1100}
              sizeClass="w-56 h-60 sm:w-64 sm:h-68"
              orbitPhotos={["/photos/3.png", "/photos/18.png"]}
              onTapBoost={onTriggerHeart}
            />

            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {[
                "★ GANTENG MAX",
                "★ PALING BAIK",
                "★ SOPAN",
                "★ SOLEH 1000%",
              ].map((badge, i) => (
                <motion.span
                  key={badge}
                  animate={{
                    rotate: [
                      i % 2 === 0 ? -3 : 3,
                      i % 2 === 0 ? 3 : -3,
                      i % 2 === 0 ? -3 : 3,
                    ],
                    scale: [1, 1.06, 1],
                  }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                  className="rounded-full bg-[#FACC15] border-2 border-[#B45309] px-3 py-1 text-[11px] font-extrabold text-[#78350F] shadow-xs"
                >
                  {badge}
                </motion.span>
              ))}
            </div>

            <p className="font-display mt-4 text-xl sm:text-2xl font-bold leading-snug text-[#1E3A8A]">
              meeee <span className="text-[#2563EB]">ropidi</span> orang paling
              ganteng didunia, orang paling baik, paling sopan, paling
              solehhhhh 😎✨👑
            </p>
          </div>
        </motion.section>

        {/* SCENE 9: ADA UNTUK KAMU */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="min-h-[82dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center text-center">
            <div className="rounded-3xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-6 py-3.5 text-white mb-4 shadow-md border-2 border-white">
              <h2 className="font-display text-2xl font-bold">
                ADA UNTUK KAMU 🫰💙
              </h2>
            </div>

            <AnimatedRofidFace
              photos={["/photos/11.png", "/photos/12.png"]}
              alt="Rofid finger heart ada untuk kamu"
              mode="jump"
              swapIntervalMs={1500}
              sizeClass="w-72 h-80 sm:w-80 sm:h-88"
              onTapBoost={onTriggerHeart}
            />
          </div>
        </motion.section>

        {/* SCENE 10: SEBELUM AKU PERGIIIII */}
        <motion.section
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="min-h-[78dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center text-center">
            <div className="rounded-full bg-[#FEF08A] border-2 border-[#CA8A04] px-6 py-2.5 mb-3 shadow-sm">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#713F12]">
                SEBELUM AKU PERGIIIII... 😳
              </h2>
            </div>

            <AnimatedRofidFace
              photos={["/photos/19.png", "/photos/7.png"]}
              alt="Rofid kaget sebelum pergi"
              mode="shock"
              swapIntervalMs={1400}
              sizeClass="w-72 h-80 sm:w-80 sm:h-88"
              onTapBoost={onTriggerHeart}
            />
          </div>
        </motion.section>

        {/* SCENE 11: BOLEH AKU MINTA PAP KAMU GAKKKK */}
        <motion.section
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="min-h-[90dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center">
            <div className="relative -mb-5 z-10">
              <motion.div
                animate={{ rotate: [-8, 8, -8], y: [0, -6, 0] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="absolute -left-2 top-6 z-20 pointer-events-none"
              >
                <BlueCamera className="w-12 h-10" />
              </motion.div>
              <AnimatedRofidFace
                photos={["/photos/16.png"]}
                alt="Rofid minta PAP"
                mode="wiggle"
                sizeClass="w-60 h-68 sm:w-68 sm:h-76"
                onTapBoost={onTriggerHeart}
              />
            </div>

            <form
              onSubmit={handleSubmitPap}
              className="blue-glass-card w-full p-5 sm:p-6 z-20"
            >
              <div className="rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-4 py-3 text-white mb-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#BAE6FD]">
                  Misi Terakhir Nica 📸
                </p>
                <h3 className="font-display mt-1 text-xl font-bold leading-snug">
                  boleh aku minta pap kamu gakkkk 🥺👉👈
                </h3>
              </div>

              <label className="w-full overflow-hidden rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-[#3B82F6] bg-[#EFF6FF] p-5 text-center cursor-pointer hover:bg-[#DBEAFE]/70 transition">
                <Upload className="w-6 h-6 text-[#2563EB] shrink-0" />
                <span className="mt-2 text-xs sm:text-sm font-bold text-[#1E3A8A] w-full max-w-full truncate block px-1">
                  {papFile
                    ? `Terpilih: ${papFile.name}`
                    : "Pilih / Ambil Foto PAP Kamu 📸"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleSelectPapFile}
                  className="hidden"
                />
              </label>

              {papPreviewUrl && (
                <div className="mt-3 rounded-2xl border-2 border-[#BFDBFE] bg-white p-2 shadow-sm">
                  <div className="relative h-64 w-full overflow-hidden rounded-xl bg-[#EFF6FF]">
                    <Image
                      src={papPreviewUrl}
                      alt="Preview PAP Nisa"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                </div>
              )}

              {papStatus && (
                <p
                  className={`mt-2.5 text-sm font-bold ${
                    papStatus.type === "ok"
                      ? "text-[#15803D]"
                      : "text-[#DC2626]"
                  }`}
                >
                  {papStatus.text}
                </p>
              )}

              <button
                type="submit"
                disabled={uploadingPap}
                className="blue-bubble-btn mt-4 w-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] text-white py-3.5 px-4 font-display text-sm sm:text-base font-bold shadow-[0_5px_0_#1E40AF] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-65"
              >
                {uploadingPap ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Mengupload PAP...
                  </>
                ) : papSent ? (
                  <>
                    <Check className="w-4 h-4" />
                    Kirim PAP Lagi 📸💙
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    Kirim PAP ke Ropid 📸💙
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.section>

        {/* SCENE 12: MAKACIHH NICAAAAAA */}
        <motion.section
          initial={{ opacity: 0, scale: 0.88 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 180 }}
          className="min-h-[82dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center text-center">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="rounded-3xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-6 py-3.5 text-white mb-4 shadow-md border-2 border-white"
            >
              <h2 className="font-display text-2xl font-bold">
                MAKACIHH NICAAAAAA 🥰💙
              </h2>
              {papSent && (
                <p className="mt-1 text-xs font-bold text-[#FEF08A]">
                  ★ PAP KAMU CANTIK BANGETTT!! ★
                </p>
              )}
            </motion.div>

            <AnimatedRofidFace
              photos={["/photos/18.png", "/photos/15.png"]}
              alt="Rofid love besar di atas kepala"
              mode="party"
              swapIntervalMs={1200}
              sizeClass="w-56 h-60 sm:w-64 sm:h-68"
              orbitPhotos={["/photos/11.png", "/photos/2.png"]}
              onTapBoost={onTriggerHeart}
            />
          </div>
        </motion.section>

        {/* SCENE 13: HAVE A NICE DAY + AUTO-PLAY LAGU */}
        <motion.section
          ref={finaleRef}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="min-h-[90dvh] flex flex-col justify-center py-8"
        >
          <div className="blue-glass-card p-6 flex flex-col items-center text-center">
            <div className="flex items-center gap-2">
              <BlueNote className="w-6 h-6 animate-bounce" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Final Message For Nisa
              </span>
              <BlueNote className="w-6 h-6 animate-bounce" />
            </div>

            <h2 className="font-display mt-2 text-2xl sm:text-3xl font-bold text-[#1E3A8A]">
              HAVE A NICE DAY!! ☀️💙
            </h2>

            <div className="my-3">
              <AnimatedRofidFace
                photos={["/photos/12.png", "/photos/3.png", "/photos/2.png"]}
                alt="Rofid double finger heart have a nice day"
                mode="jump"
                swapIntervalMs={1400}
                sizeClass="w-56 h-60 sm:w-64 sm:h-68"
                onTapBoost={onTriggerHeart}
              />
            </div>

            {/* Modern Blue Music Player Widget */}
            <div className="w-full rounded-2xl border-2 border-[#BFDBFE] bg-[#EFF6FF] p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="text-left min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                    {isPlayingMusic ? "♪ Sedang Diputar..." : "♪ Lagu Untuk Nisa"}
                  </p>
                  <p className="text-sm font-bold text-[#0F2A5F] truncate">
                    Stephen Sanchez — Until I Found You
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onToggleMusic}
                  className="blue-bubble-btn shrink-0 bg-[#2563EB] text-white px-4 py-2 text-xs font-bold shadow-[0_4px_0_#1E40AF] flex items-center gap-1.5 cursor-pointer"
                >
                  {isPlayingMusic ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      Putar
                    </>
                  )}
                </button>
              </div>

              {/* Animated blue equalizer bars */}
              <div className="mt-3 flex items-end justify-center gap-1.5 h-6">
                {[12, 20, 14, 24, 16, 22, 10, 18].map((height, idx) => (
                  <motion.div
                    key={idx}
                    animate={
                      isPlayingMusic
                        ? { height: [6, height, 8, height - 4, 6] }
                        : { height: 6 }
                    }
                    transition={{
                      duration: 0.75,
                      delay: idx * 0.08,
                      repeat: isPlayingMusic ? Infinity : 0,
                    }}
                    className="w-2.5 rounded-full bg-gradient-to-t from-[#2563EB] to-[#38BDF8]"
                  />
                ))}
              </div>

              {musicBlocked && !isPlayingMusic && (
                <p className="mt-2 text-xs font-bold text-[#1D4ED8]">
                  Klik tombol Putar di atas untuk dengerin lagunya yaa 🎵💙
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onReplayAll}
              className="blue-bubble-btn mt-4 w-full bg-white border-2 border-[#BFDBFE] text-[#1E3A8A] py-2.5 px-4 text-xs font-bold shadow-[0_4px_0_#93C5FD] flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Ulangi Dari Awal ☀️
            </button>
          </div>
        </motion.section>

        {/* Subtle Footer */}
        <footer className="mt-4 flex items-center justify-center gap-3 text-xs font-semibold text-[#3B82F6]">
          <span>Love you always, Ropid 💙</span>
          <span>•</span>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1 hover:text-[#1D4ED8] transition"
          >
            <LockKeyhole className="w-3 h-3" />
            Admin
          </Link>
        </footer>
      </div>
    </div>
  );
}
