"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useSpring,
} from "framer-motion";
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
import {
  PixelCamera,
  PixelCrown,
  PixelEarth,
  PixelHeart,
  PixelNote,
  PixelPhone,
  PixelPlanet,
  PixelRainCloud,
  PixelSparkle,
} from "@/components/PixelArt";

interface PixelLoveScrollProps {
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

const DODGE_POSITIONS = [
  { x: 0, y: 0, rotate: 0 },
  { x: 62, y: -8, rotate: 7 },
  { x: -64, y: 24, rotate: -8 },
  { x: 54, y: 36, rotate: 5 },
  { x: -56, y: -10, rotate: -6 },
  { x: 68, y: 16, rotate: 9 },
  { x: -62, y: 38, rotate: -7 },
];

const DODGE_TAUNTS = [
  "Wleee gak kenaa 😜",
  "Gabisa dipencet wleee 😝",
  "Pencet AYOKKK aja dong ayang 🥺",
  "Eitsss lariii 🏃💨",
];

export default function PixelLoveScroll({
  isPlayingMusic,
  musicBlocked,
  onReachFinale,
  onToggleMusic,
  onTriggerHeart,
  onReplayAll,
}: PixelLoveScrollProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  // Scene 4B: Pertanyaan Joging Pagi (sebelum Scene 5)
  const [joggingText, setJoggingText] = useState("");
  const [savingJogging, setSavingJogging] = useState(false);
  const [joggingSent, setJoggingSent] = useState(false);
  const [joggingStatus, setJoggingStatus] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  // Scene 5: Jawaban Nisa mau ngapain aja hari ini
  const [planText, setPlanText] = useState("");
  const [savedPlanText, setSavedPlanText] = useState("");
  const [savingPlan, setSavingPlan] = useState(false);
  const [planStatus, setPlanStatus] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  // Scene 14: Upload PAP Nisa
  const [papFile, setPapFile] = useState<File | null>(null);
  const [papPreviewUrl, setPapPreviewUrl] = useState<string | null>(null);
  const [uploadingPap, setUploadingPap] = useState(false);
  const [papSent, setPapSent] = useState(false);
  const [papStatus, setPapStatus] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  // Scene Apology & Date Invite (disisipkan setelah Scene 12)
  const [dateAccepted, setDateAccepted] = useState(false);
  const [dodgeIndex, setDodgeIndex] = useState(0);
  const [dateChoice, setDateChoice] = useState<"rumah" | "keluar" | null>(null);
  const [outingSuggestion, setOutingSuggestion] = useState("");
  const [savingDateChoice, setSavingDateChoice] = useState(false);
  const [dateStatus, setDateStatus] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);
  const dateFollowupRef = useRef<HTMLElement | null>(null);

  // Scene 16 Finale intersection trigger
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
          ? "Tercatat di mode pratinjau! 💖 (Hubungkan Supabase agar tersimpan permanen)"
          : "Yeayy udah kekirim ke Rofid! Sekarang scroll ke bawah yaa 💖",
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

  const handleSubmitJogging = async (e: React.FormEvent) => {
    e.preventDefault();
    setJoggingStatus(null);
    const trimmed = joggingText.trim();
    if (!trimmed) {
      setJoggingStatus({
        type: "err",
        text: "Ceritain dulu dong jogingnya tadi gimana 😜",
      });
      return;
    }

    setSavingJogging(true);
    try {
      const res = await fetch("/api/answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mood: "Cerita Joging Pagi 🏃‍♀️",
          answers: [
            {
              question_text: "gimana jogingnya pagi ini???",
              answer_text: trimmed,
              mood: "Cerita Joging Pagi 🏃‍♀️",
            },
          ],
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setJoggingStatus({
          type: "err",
          text: data.error || "Gagal ngirim jawaban.",
        });
        return;
      }

      setJoggingSent(true);
      onTriggerHeart();
      setJoggingStatus({
        type: "ok",
        text: "jawaban sudah terkirim ke ropid yang gak diajak joging 🙂",
      });
    } catch {
      setJoggingStatus({
        type: "err",
        text: "Koneksi error nih, coba kirim lagi yaa!",
      });
    } finally {
      setSavingJogging(false);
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
          ? "PAP cantik diterima di Demo Mode! 💖 (Hubungkan Supabase agar Rofid bisa lihat)"
          : "PAP CANTIK KAMU UDAH MASUK KE ROPID!! MAKACIHHH 💖📸",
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

  const handleDodgeButton = () => {
    setDodgeIndex((prev) => prev + 1);
  };

  const handleAcceptDate = () => {
    setDateAccepted(true);
    onTriggerHeart();
    window.setTimeout(() => {
      dateFollowupRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 240);
  };

  const submitDateAnswer = async (
    choice: "rumah" | "keluar",
    answerText: string
  ) => {
    setDateStatus(null);
    setSavingDateChoice(true);
    try {
      const res = await fetch("/api/answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mood: "Kencan Permintaan Maaf 💖",
          answers: [
            {
              question_text:
                choice === "rumah"
                  ? "yeayyyyyy, kemana yaaa kita enaknya?"
                  : "yeayyyyyy, kemana yaaa kita enaknya? (Keluar)",
              answer_text: answerText,
              mood: "Kencan Permintaan Maaf 💖",
            },
          ],
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setDateStatus({
          type: "err",
          text: data.error || "Gagal ngirim pilihan kencan.",
        });
        return;
      }
      onTriggerHeart();
      setDateStatus({
        type: "ok",
        text:
          choice === "rumah"
            ? data.isDemoMode
              ? "Tercatat: Main di rumah 🏠💖 (Mode Pratinjau)"
              : "Siappp! Main di rumah bareng ayang udah kekirim ke Rofid 🏠💖"
            : data.isDemoMode
              ? "Saran tempat keluar udah tercatat 💖 (Mode Pratinjau)"
              : "Saran tempat keluar kamu udah masuk ke Rofid!! Gasss 🚗💖",
      });
    } catch {
      setDateStatus({
        type: "err",
        text: "Koneksi bermasalah nih, coba kirim lagi yaa!",
      });
    } finally {
      setSavingDateChoice(false);
    }
  };

  const handlePickHomeDate = () => {
    setDateChoice("rumah");
    submitDateAnswer("rumah", "Main di rumah 🏠");
  };

  const handleSubmitOuting = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = outingSuggestion.trim();
    if (!trimmed) {
      setDateStatus({
        type: "err",
        text: "Kasih saran tempatnya dulu dong ayang 🥺✨",
      });
      return;
    }
    submitDateAnswer("keluar", `Keluar — Saran Nisa: ${trimmed}`);
  };

  return (
    <div className="relative z-10 w-full">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-2 origin-left bg-[#E03A76] z-50 border-b-2 border-[#7A1942]"
      />

      {/* Sticky Top Header */}
      <header className="sticky top-2 z-40 mx-auto max-w-md px-3 pt-2 flex items-center justify-between gap-2">
        <div className="pixel-box-sm bg-white/95 px-3 py-1.5">
          <span className="font-pixel-ui text-[9px] sm:text-[11px] font-bold tracking-wider text-[#7A1942]">
            A LITTLE LOVE TO START YOUR DAY
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleMusic}
          className={`pixel-btn px-2.5 py-1.5 font-pixel-ui text-[10px] font-bold flex items-center gap-1.5 cursor-pointer ${
            isPlayingMusic
              ? "bg-[#E03A76] text-white"
              : "bg-white text-[#7A1942]"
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
              <span>LAGU</span>
            </>
          )}
        </button>
      </header>

      <div className="mx-auto max-w-md px-4 pb-16 flex flex-col">
        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 mb-2 text-center"
        >
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="inline-block font-pixel-ui text-xs text-[#A2406A]"
          >
            scroll pelan-pelan ↓
          </motion.span>
        </motion.div>

        {/* SCENE 1: SELAMAT PAGIIIII (Foto 2) */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="min-h-[82dvh] flex flex-col justify-center py-8"
        >
          <div className="relative flex flex-col">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 180 }}
              className="z-10"
            >
              <div className="flex items-center gap-2 mb-1">
                <motion.div
                  animate={{
                    opacity: [0, 1, 1, 0],
                    scale: [0.3, 1.2, 1, 0.3],
                    y: [8, -6, -14],
                  }}
                  transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <PixelHeart className="w-6 h-6" />
                </motion.div>
                <PixelSparkle className="w-5 h-5" />
              </div>
              <h2 className="font-pixel-display text-xl sm:text-2xl leading-relaxed text-[#E03A76] pixel-text-outline-white">
                SELAMAT
                <br />
                PAGIIIII !! ☀️
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60, rotate: 4 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 140, damping: 16 }}
              className="relative w-72 h-80 sm:w-80 sm:h-96 self-end -mt-6"
            >
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full h-full"
              >
                <Image
                  src="/photos/2.png"
                  alt="Rofid senyum selamat pagi"
                  fill
                  unoptimized
                  priority
                  className="object-contain object-bottom pixel-sticker"
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* SCENE 2: SAYANGKUUU / MY LOVE (Foto 3) */}
        <motion.section
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="min-h-[84dvh] flex flex-col justify-center py-8"
        >
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: -24, rotate: -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: -1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="self-start z-10 ml-1"
            >
              <span className="font-pixel-display inline-block text-2xl sm:text-3xl text-[#FF5C97] pixel-text-outline">
                MY LOVE
              </span>
              <p className="font-pixel-display mt-2 text-lg sm:text-xl text-[#C82362] pixel-text-outline-white">
                SAYANGKUUU 🫶
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 160 }}
              className="relative w-80 h-80 sm:w-96 sm:h-96 -mt-4"
            >
              <motion.div
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: [0.3, 1.22, 1, 0.25],
                  y: [12, -10, -22],
                }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-4 top-10 z-20"
              >
                <PixelHeart className="w-9 h-9" />
              </motion.div>
              <motion.div
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: [0.3, 1.25, 0.95, 0.25],
                  y: [12, -12, -24],
                }}
                transition={{
                  duration: 2.6,
                  delay: 0.9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute right-4 top-20 z-20"
              >
                <PixelHeart className="w-8 h-8" />
              </motion.div>

              <Image
                src="/photos/3.png"
                alt="Rofid handsign love"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </motion.div>
          </div>
        </motion.section>

        {/* SCENE 3: DUNIAKU + GAMBAR BUMI (Foto 4) */}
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
              className="font-pixel-display text-2xl sm:text-3xl text-[#0284C7] pixel-text-outline-white text-center mb-3"
            >
              DUNIAKU 🌍✨
            </motion.h2>

            {/* Spinning & floating Pixel Earth right above Rofid's open palms */}
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-20 -mb-14 flex items-center justify-center"
            >
              <PixelSparkle className="w-6 h-6 absolute -left-8 -top-2 animate-pulse" />
              <PixelEarth className="w-28 h-28 sm:w-32 sm:h-32 drop-shadow-[0_6px_0_rgba(30,58,95,0.25)]" />
              <PixelSparkle className="w-6 h-6 absolute -right-8 top-2 animate-pulse" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              className="relative w-72 h-80 sm:w-80 sm:h-88"
            >
              <Image
                src="/photos/4.png"
                alt="Rofid mengangkat duniaku"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </motion.div>
          </div>
        </motion.section>

        {/* SCENE 4: SEMESTAKU + GAMBAR SEMESTA (Foto 5) */}
        <motion.section
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="min-h-[86dvh] flex flex-col justify-center py-8"
        >
          <div className="pixel-box relative overflow-hidden bg-gradient-to-b from-[#1E103C] via-[#3D165E] to-[#7A1942] p-5 pt-7">
            {/* Twinkling Pixel Stars */}
            {UNIVERSE_STARS.map((star) => (
              <motion.div
                key={star.id}
                style={{ left: star.left, top: star.top }}
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                transition={{
                  duration: 1.8,
                  delay: star.delay,
                  repeat: Infinity,
                }}
                className="absolute"
              >
                <PixelSparkle className="w-5 h-5" />
              </motion.div>
            ))}

            {/* Orbiting Saturn Pixel Planet */}
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-4 top-12 z-10"
            >
              <PixelPlanet className="w-20 h-16" />
            </motion.div>

            <motion.div
              animate={{
                opacity: [0, 1, 1, 0],
                scale: [0.35, 1.2, 1, 0.3],
                y: [10, -8, -16],
              }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-4 top-16 z-10"
            >
              <PixelHeart className="w-8 h-8" />
            </motion.div>

            <h2 className="font-pixel-display relative z-20 text-center text-xl sm:text-2xl text-[#FDE047] pixel-text-outline">
              SEMESTAKU 🌌🪐
            </h2>

            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 150 }}
              className="relative mx-auto mt-4 h-72 sm:h-80 w-full"
            >
              <Image
                src="/photos/5.png"
                alt="Rofid merentangkan tangan untuk semestaku"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </motion.div>
          </div>
        </motion.section>

        {/* SCENE 4B: GIMANA JOGINGNYA PAGI INI??? (Foto 10 + Input Jawaban) */}
        <motion.section
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="min-h-[88dvh] flex flex-col justify-center py-8"
        >
          <div className="relative flex flex-col items-center">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-56 h-64 sm:w-64 sm:h-72 -mb-4 z-10"
            >
              <Image
                src="/photos/10.png"
                alt="Rofid nanya joging pagi"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </motion.div>

            <form
              onSubmit={handleSubmitJogging}
              className="pixel-box w-full bg-white p-5 z-20"
            >
              <div className="pixel-box-sm bg-[#E03A76] px-3.5 py-2.5 text-white mb-3">
                <p className="font-pixel-ui text-[10px] uppercase tracking-wider text-[#FFE0EC]">
                  YANG BARU PULANG JOGING 🏃‍♀️☀️
                </p>
                <h3 className="font-pixel-body mt-1 text-lg sm:text-xl font-bold leading-snug">
                  gimana jogingnya pagi ini???
                </h3>
              </div>

              <textarea
                rows={3}
                value={joggingText}
                onChange={(e) => setJoggingText(e.target.value)}
                placeholder="Seru gak jogingnya pagi ini...?"
                className="w-full border-3 border-[#7A1942] bg-[#FFF8FB] p-3 font-pixel-body text-base text-[#5A1132] placeholder:text-[#BA7993] focus:outline-none focus:bg-white resize-none"
              />

              {joggingStatus && (
                <p
                  className={`mt-2 font-pixel-body text-sm font-bold ${
                    joggingStatus.type === "ok"
                      ? "text-[#15803D]"
                      : "text-[#D11A48]"
                  }`}
                >
                  {joggingStatus.text}
                </p>
              )}

              <button
                type="submit"
                disabled={savingJogging}
                className="pixel-btn mt-3 w-full bg-[#E03A76] text-white py-3 px-4 font-pixel-ui text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-65"
              >
                {savingJogging ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    MENGIRIM...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    {joggingSent
                      ? "UPDATE CERITA JOGING 💌"
                      : "KIRIM JAWABAN 💌"}
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.section>

        {/* SCENE 5: HAIII GEMBELLL KAMU HARI INI MAU NGAPAIN AJAAA? (Foto 6 + Input Jawaban) */}
        <motion.section
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="min-h-[88dvh] flex flex-col justify-center py-8"
        >
          <div className="relative flex flex-col items-center">
            <motion.div
              animate={{ rotate: [-1.5, 1.5, -1.5] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-56 h-64 sm:w-64 sm:h-72 -mb-4 z-10"
            >
              <Image
                src="/photos/6.png"
                alt="Rofid nanya ke gembelll"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </motion.div>

            <form
              onSubmit={handleSubmitPlan}
              className="pixel-box w-full bg-white p-5 z-20"
            >
              <div className="pixel-box-sm bg-[#E03A76] px-3.5 py-2.5 text-white mb-3">
                <p className="font-pixel-ui text-[10px] uppercase tracking-wider text-[#FFE0EC]">
                  PERTANYAAN UNTUK GEMBELLL 💌
                </p>
                <h3 className="font-pixel-body mt-1 text-lg sm:text-xl font-bold leading-snug">
                  haiii gembelll kamu hari ini mau ngapain ajaaa? 🥺✨
                </h3>
              </div>

              <textarea
                rows={4}
                value={planText}
                onChange={(e) => setPlanText(e.target.value)}
                placeholder="Ceritain semua kegiatan kamu hari ini di sini yaa..."
                className="w-full border-3 border-[#7A1942] bg-[#FFF8FB] p-3 font-pixel-body text-base text-[#5A1132] placeholder:text-[#BA7993] focus:outline-none focus:bg-white resize-none"
              />

              {planStatus && (
                <p
                  className={`mt-2 font-pixel-body text-sm font-bold ${
                    planStatus.type === "ok"
                      ? "text-[#15803D]"
                      : "text-[#D11A48]"
                  }`}
                >
                  {planStatus.text}
                </p>
              )}

              <button
                type="submit"
                disabled={savingPlan}
                className="pixel-btn mt-3 w-full bg-[#E03A76] text-white py-3 px-4 font-pixel-ui text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-65"
              >
                {savingPlan ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    MENGIRIM...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    {savedPlanText
                      ? "UPDATE JAWABAN KE ROPID 💖"
                      : "KIRIM JAWABAN KE ROPID 💌"}
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.section>

        {/* SCENE 6: WAHHH LUMAYAN BANYAK YAAA (Foto 7) */}
        <motion.section
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 200, damping: 16 }}
          className="min-h-[80dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center text-center">
            <div className="pixel-box bg-[#FFF8FB] px-5 py-3.5 max-w-sm">
              <h2 className="font-pixel-display text-base sm:text-lg leading-relaxed text-[#E03A76]">
                WAHHH LUMAYAN BANYAK YAAA!! 😱
              </h2>
              {savedPlanText && (
                <p className="font-pixel-body mt-2 text-sm font-semibold text-[#7A1942] bg-[#FFE8F1] px-2.5 py-1.5 border border-[#E03A76]">
                  &ldquo;{savedPlanText}&rdquo;
                </p>
              )}
            </div>

            <motion.div
              animate={{ x: [0, -3, 3, -2, 2, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.5 }}
              className="relative w-72 h-80 sm:w-80 sm:h-88 mt-2"
            >
              <Image
                src="/photos/7.png"
                alt="Rofid kaget pegang pipi"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </motion.div>
          </div>
        </motion.section>

        {/* SCENE 7: TAPII TENANGG (Foto 10) */}
        <motion.section
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="min-h-[78dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center">
            <div className="pixel-box-sm bg-white px-5 py-3 mb-2">
              <h2 className="font-pixel-display text-lg sm:text-xl text-[#7A1942]">
                TAPII TENANGG... 😌✨
              </h2>
            </div>

            <div className="relative w-72 h-80 sm:w-80 sm:h-88">
              <PixelSparkle className="w-6 h-6 absolute left-4 top-8 animate-pulse" />
              <Image
                src="/photos/10.png"
                alt="Rofid tatapan tenang"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </div>
          </div>
        </motion.section>

        {/* SCENE 8: MEEEE ROPIDI PALING GANTENG, BAIK, SOPAN, SOLEHHHHH (Foto 15 - SUPER ALAY) */}
        <motion.section
          initial={{ opacity: 0, scale: 0.88 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ type: "spring", stiffness: 180 }}
          className="min-h-[90dvh] flex flex-col justify-center py-8"
        >
          <div className="pixel-box bg-gradient-to-b from-[#FFE0EC] via-[#FFF6FA] to-[#FFE9B8] p-5 flex flex-col items-center text-center relative overflow-hidden">
            {/* Bouncing Crown */}
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [-4, 4, -4] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="z-20 -mb-3"
            >
              <PixelCrown className="w-16 h-12" />
            </motion.div>

            <div className="relative w-64 h-68 sm:w-72 sm:h-76">
              <PixelSparkle className="w-7 h-7 absolute left-0 top-6 animate-spin" />
              <PixelSparkle className="w-7 h-7 absolute right-0 top-6 animate-spin" />
              <Image
                src="/photos/15.png"
                alt="Ropidi paling ganteng sedunia"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </div>

            {/* Wiggling Alay Badges */}
            <div className="flex flex-wrap justify-center gap-1.5 mt-3">
              {["★ GANTENG MAX", "★ PALING BAIK", "★ SOPAN", "★ SOLEH 1000%"].map(
                (badge, i) => (
                  <motion.span
                    key={badge}
                    animate={{ rotate: [i % 2 === 0 ? -2 : 2, i % 2 === 0 ? 2 : -2, i % 2 === 0 ? -2 : 2] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                    className="pixel-box-sm bg-[#FACC15] px-2.5 py-1 font-pixel-ui text-[10px] font-bold text-[#5A1132]"
                  >
                    {badge}
                  </motion.span>
                )
              )}
            </div>

            <p className="font-pixel-body mt-4 text-lg sm:text-xl font-bold leading-snug text-[#7A1942]">
              meeee <span className="text-[#E03A76]">ropidi</span> orang paling
              ganteng didunia, orang paling baik, paling sopan, paling
              solehhhhh 😎✨👑
            </p>
          </div>
        </motion.section>

        {/* SCENE 9: ADA UNTUK KAMU (Foto 11) */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="min-h-[82dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center text-center">
            <div className="pixel-box bg-[#E03A76] px-5 py-3 text-white mb-3">
              <h2 className="font-pixel-display text-lg sm:text-xl leading-relaxed">
                ADA UNTUK KAMU 🫰💖
              </h2>
            </div>

            <div className="relative w-72 h-80 sm:w-80 sm:h-88">
              <motion.div
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: [0.35, 1.22, 1, 0.3],
                  y: [12, -14, -24],
                }}
                transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-6 top-8 z-20"
              >
                <PixelHeart className="w-8 h-8" />
              </motion.div>
              <motion.div
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: [0.35, 1.22, 1, 0.3],
                  y: [12, -14, -24],
                }}
                transition={{
                  duration: 2.5,
                  delay: 0.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute right-6 top-8 z-20"
              >
                <PixelHeart className="w-8 h-8" />
              </motion.div>

              <Image
                src="/photos/11.png"
                alt="Rofid finger heart ada untuk kamu"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </div>
          </div>
        </motion.section>

        {/* SCENE 10: SO... (Foto 17) */}
        <motion.section
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="min-h-[75dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center">
            <motion.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="pixel-box-sm bg-white px-6 py-3 mb-2"
            >
              <h2 className="font-pixel-display text-2xl text-[#C82362]">
                SO... 🤔
              </h2>
            </motion.div>

            <div className="relative w-72 h-80 sm:w-80 sm:h-88">
              <Image
                src="/photos/17.png"
                alt="Rofid mikir so"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </div>
          </div>
        </motion.section>

        {/* SCENE 11: KALO ADA APA-APA KABARIN AKU YAAAAA (Foto 14 + Rain Cloud) */}
        <motion.section
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="min-h-[84dvh] flex flex-col justify-center py-8"
        >
          <div className="pixel-box bg-[#EEF6FF] p-5 flex flex-col items-center text-center relative overflow-hidden">
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="mb-1"
            >
              <PixelRainCloud className="w-20 h-16" />
            </motion.div>

            <div className="relative w-64 h-72 sm:w-72 sm:h-80">
              <Image
                src="/photos/14.png"
                alt="Rofid sedih kalau gak dikabarin"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </div>

            <div className="pixel-box-sm mt-3 bg-white px-4 py-3">
              <p className="font-pixel-body text-lg sm:text-xl font-bold leading-snug text-[#1E3A5F]">
                kalo ada apa-apa kabarin aku yaaaaa, soalny aku sedih kalo gak ada
                kabar dari kamu.... 🥺💧
              </p>
            </div>
          </div>
        </motion.section>

        {/* SCENE 12: CALL ME YAAAAAA CANTIKKKK ❤ (Foto 13 + Pixel Phone) */}
        <motion.section
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 180 }}
          className="min-h-[84dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center gap-3 mb-2">
              <motion.div
                animate={{ rotate: [-12, 12, -12, 12, 0] }}
                transition={{ duration: 0.7, repeat: Infinity, repeatDelay: 1.1 }}
              >
                <PixelPhone className="w-12 h-12" />
              </motion.div>
              <span className="pixel-box-sm bg-[#E03A76] px-3.5 py-1.5 font-pixel-ui text-xs font-bold text-white">
                CALL ROPID 24/7 ♥
              </span>
            </div>

            <div className="relative w-72 h-80 sm:w-80 sm:h-88">
              <Image
                src="/photos/13.png"
                alt="Rofid nunjuk call me"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </div>

            <div className="pixel-box mt-2 bg-white px-5 py-3.5">
              <p className="font-pixel-body text-lg sm:text-xl font-bold text-[#7A1942]">
                dan jika kamu butuh apa-apa{" "}
                <span className="text-[#E03A76] underline decoration-2">
                  call me yaaaaaa cantikkkk ❤
                </span>
              </p>
            </div>
          </div>
        </motion.section>

        {/* SCENE 12A: MAAF BANGET YAA UNTUK SEMALAM (Foto 9) */}
        <motion.section
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="min-h-[82dvh] flex flex-col justify-center py-8"
        >
          <div className="pixel-box bg-[#FFF5F9] p-5 flex flex-col items-center text-center">
            <span className="pixel-box-sm bg-[#E03A76] px-3 py-1 font-pixel-ui text-[10px] font-bold text-white mb-2">
              samaaa aku minta maaf yaaa... 🥺
            </span>
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              className="relative w-64 h-72 sm:w-72 sm:h-80"
            >
              <Image
                src="/photos/9.png"
                alt="Rofid nunduk minta maaf"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </motion.div>

            <div className="pixel-box-sm mt-3 bg-white px-4 py-3">
              <p className="font-pixel-body text-lg sm:text-xl font-bold leading-snug text-[#7A1942]">
                maaf banget yaa untuk semalam aku menghilang tanpa kabar... aku
                tau itu pasti bikin kamu kesel, nungguin, dan kepikiran 💔
              </p>
            </div>
          </div>
        </motion.section>

        {/* SCENE 12B: AKUUUUUUU (Foto 8) */}
        <motion.section
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="min-h-[76dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center text-center">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="pixel-box-sm bg-white px-6 py-3 mb-2"
            >
              <h2 className="font-pixel-display text-lg sm:text-xl text-[#C82362]">
                AKUUUUUUU... 👉👈
              </h2>
            </motion.div>

            <div className="relative w-72 h-80 sm:w-80 sm:h-88">
              <Image
                src="/photos/8.png"
                alt="Rofid canggung akuuuuuuu"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </div>

            <div className="pixel-box-sm mt-2 bg-white px-4 py-2.5 max-w-sm">
              <p className="font-pixel-body text-base sm:text-lg font-bold text-[#7A1942]">
                jujur aku bingung banget gimana mau ngomongnya...
              </p>
            </div>
          </div>
        </motion.section>

        {/* SCENE 12D: JADI SEBAGAI PENEBUSAN SALAH AKU MAU GAKKK MAIN MALAM INIIII (Foto 11 + Tombol Kabur) */}
        <motion.section
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ type: "spring", stiffness: 180 }}
          className="min-h-[88dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="relative w-60 h-68 sm:w-68 sm:h-76 -mb-4 z-10"
            >
              <motion.div
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: [0.3, 1.2, 1, 0.3],
                  y: [10, -10, -20],
                }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-4 top-6 z-20"
              >
                <PixelHeart className="w-8 h-8" />
              </motion.div>
              <Image
                src="/photos/11.png"
                alt="Rofid ajak keluar minta maaf"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </motion.div>

            <div className="pixel-box w-full bg-white p-5 z-20 text-center">
              <div className="pixel-box-sm bg-[#E03A76] px-4 py-3 text-white mb-4">
                <p className="font-pixel-body text-lg sm:text-xl font-bold leading-snug">
                  jadi.... sebagai penebusan salah aku dan biar bikin kamu senyum
                  lagi... mau gakkk kamu main malam iniiii🥺💖
                </p>
              </div>

              {!dateAccepted ? (
                <div className="flex flex-col items-center">
                  <motion.button
                    type="button"
                    animate={{ scale: Math.min(1 + dodgeIndex * 0.06, 1.22) }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAcceptDate}
                    className="pixel-btn w-full bg-[#E03A76] text-white py-3.5 px-5 font-pixel-ui text-sm sm:text-base font-bold uppercase cursor-pointer"
                  >
                    AYOKKK 💖
                  </motion.button>

                  {dodgeIndex > 0 && (
                    <p className="font-pixel-body mt-2.5 text-xs font-bold text-[#C82362]">
                      {DODGE_TAUNTS[(dodgeIndex - 1) % DODGE_TAUNTS.length]}
                    </p>
                  )}

                  <div className="relative h-24 w-full flex items-start justify-center pt-4 overflow-visible">
                    <motion.button
                      type="button"
                      animate={DODGE_POSITIONS[dodgeIndex % DODGE_POSITIONS.length]}
                      transition={{ type: "spring", stiffness: 420, damping: 22 }}
                      onMouseEnter={handleDodgeButton}
                      onTouchStart={(e) => {
                        e.preventDefault();
                        handleDodgeButton();
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleDodgeButton();
                      }}
                      className="pixel-btn bg-white text-[#7A1942] px-4 py-2 font-pixel-ui text-xs font-bold cursor-pointer select-none"
                    >
                      gak mau ahh 😒
                    </motion.button>
                  </div>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="pixel-box-sm bg-[#DCFCE7] px-4 py-3 font-pixel-ui text-xs sm:text-sm font-bold text-[#166534]"
                >
                  ✓ YEAYYY KAMU PILIH AYOKKK!! SCROLL DIKIT KE BAWAH YAA 💖
                </motion.div>
              )}
            </div>
          </div>
        </motion.section>

        {/* SCENE 12E: YEAYYYYYY, KEMANA YAAA KITA ENAKNYA (Muncul setelah AYOKKK diklik) */}
        <AnimatePresence>
          {dateAccepted && (
            <motion.section
              ref={dateFollowupRef}
              initial={{ opacity: 0, y: 36, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 180 }}
              className="min-h-[86dvh] flex flex-col justify-center py-8"
            >
              <div className="flex flex-col items-center">
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="relative w-60 h-68 sm:w-68 sm:h-76 -mb-4 z-10"
                >
                  <PixelSparkle className="w-6 h-6 absolute left-2 top-6 animate-pulse" />
                  <PixelSparkle className="w-6 h-6 absolute right-2 top-6 animate-pulse" />
                  <Image
                    src="/photos/15.png"
                    alt="Rofid seneng banget diajak keluar"
                    fill
                    unoptimized
                    className="object-contain object-bottom pixel-sticker"
                  />
                </motion.div>

                <div className="pixel-box w-full bg-white p-5 z-20">
                  <div className="pixel-box-sm bg-[#E03A76] px-4 py-3 text-white mb-4 text-center">
                    <h3 className="font-pixel-body text-lg sm:text-xl font-bold leading-snug">
                      yeayyyyyy makacihh udah mau maafin aku!! kemana yaaa kita
                      enaknya main? 🥰✨
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      disabled={savingDateChoice}
                      onClick={handlePickHomeDate}
                      className={`pixel-btn py-3 px-3 font-pixel-ui text-xs font-bold cursor-pointer ${
                        dateChoice === "rumah"
                          ? "bg-[#4ADE80] text-[#14532D]"
                          : "bg-white text-[#7A1942] hover:bg-[#FFE6F0]"
                      }`}
                    >
                      🏠 Main di rumah
                    </button>
                    <button
                      type="button"
                      disabled={savingDateChoice}
                      onClick={() => {
                        setDateChoice("keluar");
                        setDateStatus(null);
                      }}
                      className={`pixel-btn py-3 px-3 font-pixel-ui text-xs font-bold cursor-pointer ${
                        dateChoice === "keluar"
                          ? "bg-[#E03A76] text-white"
                          : "bg-white text-[#7A1942] hover:bg-[#FFE6F0]"
                      }`}
                    >
                      🚗 Keluar
                    </button>
                  </div>

                  {dateChoice === "keluar" && (
                    <form onSubmit={handleSubmitOuting} className="mt-4 space-y-3">
                      <textarea
                        rows={3}
                        value={outingSuggestion}
                        onChange={(e) => setOutingSuggestion(e.target.value)}
                        placeholder="Kasih saran dong kita enaknya keluar kemana ayang? 🥺✨"
                        className="w-full border-3 border-[#7A1942] bg-[#FFF8FB] p-3 font-pixel-body text-sm sm:text-base text-[#5A1132] placeholder:text-[#BA7993] focus:outline-none focus:bg-white resize-none"
                      />
                      <button
                        type="submit"
                        disabled={savingDateChoice}
                        className="pixel-btn w-full bg-[#E03A76] text-white py-3 px-4 font-pixel-ui text-xs font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-65"
                      >
                        {savingDateChoice ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            MENGIRIM...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            KIRIM SARAN KE ROPID 💌
                          </>
                        )}
                      </button>
                    </form>
                  )}

                  {dateStatus && (
                    <p
                      className={`mt-3 font-pixel-body text-sm font-bold text-center ${
                        dateStatus.type === "ok"
                          ? "text-[#15803D]"
                          : "text-[#D11A48]"
                      }`}
                    >
                      {dateStatus.text}
                    </p>
                  )}
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* SCENE 13: SEBELUM AKU PERGIIIII (Foto 19) */}
        <motion.section
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="min-h-[78dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center text-center">
            <div className="pixel-box-sm bg-[#FEF08A] px-5 py-2.5 mb-2">
              <h2 className="font-pixel-display text-base sm:text-lg text-[#7A1942]">
                SEBELUM AKU PERGIIIII... 😳
              </h2>
            </div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative w-72 h-80 sm:w-80 sm:h-88"
            >
              <Image
                src="/photos/19.png"
                alt="Rofid kaget sebelum pergi"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </motion.div>
          </div>
        </motion.section>

        {/* SCENE 14: BOLEH AKU MINTA PAP KAMU GAKKKK (Foto 16 + Upload PAP) */}
        <motion.section
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="min-h-[90dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="relative w-64 h-72 sm:w-72 sm:h-80 -mb-4 z-10"
            >
              <PixelCamera className="w-12 h-10 absolute left-2 top-6 z-20" />
              <Image
                src="/photos/16.png"
                alt="Rofid minta PAP"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </motion.div>

            <form
              onSubmit={handleSubmitPap}
              className="pixel-box w-full bg-white p-5 z-20"
            >
              <div className="pixel-box-sm bg-[#E03A76] px-3.5 py-2.5 text-white mb-3">
                <p className="font-pixel-ui text-[10px] uppercase tracking-wider text-[#FFE0EC]">
                  MISION TERAKHIR NICA 📸
                </p>
                <h3 className="font-pixel-body mt-1 text-xl font-bold leading-snug">
                  boleh aku minta pap kamu gakkkk 🥺👉👈
                </h3>
              </div>

              <label className="w-full overflow-hidden flex flex-col items-center justify-center border-3 border-dashed border-[#E03A76] bg-[#FFF4F8] p-4 text-center cursor-pointer hover:bg-[#FFE8F1] transition">
                <Upload className="w-6 h-6 text-[#E03A76] shrink-0" />
                <span className="font-pixel-ui mt-2 text-xs font-bold text-[#7A1942] w-full max-w-full truncate block px-1">
                  {papFile
                    ? `TERPILIH: ${papFile.name}`
                    : "PILIH / AMBIL FOTO PAP KAMU 📸"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleSelectPapFile}
                  className="hidden"
                />
              </label>

              {papPreviewUrl && (
                <div className="pixel-box-sm mt-3 bg-[#FFF8FB] p-2.5">
                  <div className="relative h-64 w-full overflow-hidden bg-[#FFE8F1]">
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
                  className={`mt-2 font-pixel-body text-sm font-bold ${
                    papStatus.type === "ok"
                      ? "text-[#15803D]"
                      : "text-[#D11A48]"
                  }`}
                >
                  {papStatus.text}
                </p>
              )}

              <button
                type="submit"
                disabled={uploadingPap}
                className="pixel-btn mt-3 w-full bg-[#E03A76] text-white py-3 px-4 font-pixel-ui text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-65"
              >
                {uploadingPap ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    MENGUPLOAD PAP...
                  </>
                ) : papSent ? (
                  <>
                    <Check className="w-4 h-4" />
                    KIRIM PAP LAGI 📸💖
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    KIRIM PAP KE ROPID 📸💖
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.section>

        {/* SCENE 15: MAKACIHH NICAAAAAA (Foto 18) */}
        <motion.section
          initial={{ opacity: 0, scale: 0.88 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 180 }}
          className="min-h-[82dvh] flex flex-col justify-center py-8"
        >
          <div className="flex flex-col items-center text-center">
            <motion.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="pixel-box bg-[#E03A76] px-5 py-3 text-white mb-2"
            >
              <h2 className="font-pixel-display text-lg sm:text-xl leading-relaxed">
                MAKACIHH NICAAAAAA 🥰💖
              </h2>
              {papSent && (
                <p className="font-pixel-ui mt-1 text-[10px] text-[#FEF08A]">
                  ★ PAP KAMU CANTIK BANGETTT!! ★
                </p>
              )}
            </motion.div>

            <div className="relative w-72 h-80 sm:w-80 sm:h-88">
              <motion.div
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: [0.3, 1.25, 1, 0.3],
                  y: [12, -12, -22],
                }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-2 top-6 z-20"
              >
                <PixelHeart className="w-9 h-9" />
              </motion.div>
              <motion.div
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: [0.3, 1.25, 1, 0.3],
                  y: [12, -12, -22],
                }}
                transition={{
                  duration: 2.4,
                  delay: 0.75,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute right-2 top-6 z-20"
              >
                <PixelHeart className="w-9 h-9" />
              </motion.div>

              <Image
                src="/photos/18.png"
                alt="Rofid love besar di atas kepala"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </div>
          </div>
        </motion.section>

        {/* SCENE 16: HAVE A NICE DAY + AUTO-PLAY LAGU (Foto 12) */}
        <motion.section
          ref={finaleRef}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="min-h-[90dvh] flex flex-col justify-center py-8"
        >
          <div className="pixel-box bg-white p-6 flex flex-col items-center text-center">
            <div className="flex items-center gap-2">
              <PixelNote className="w-6 h-6 animate-bounce" />
              <span className="font-pixel-ui text-xs font-bold text-[#E03A76]">
                FINAL MESSAGE FOR NISA
              </span>
              <PixelNote className="w-6 h-6 animate-bounce" />
            </div>

            <h2 className="font-pixel-display mt-3 text-xl sm:text-2xl leading-relaxed text-[#7A1942]">
              HAVE A NICE DAY!! ☀️💖
            </h2>

            <div className="relative w-64 h-72 sm:w-72 sm:h-76 mt-2">
              <Image
                src="/photos/12.png"
                alt="Rofid double finger heart have a nice day"
                fill
                unoptimized
                className="object-contain object-bottom pixel-sticker"
              />
            </div>

            {/* Pixel Music Player Widget */}
            <div className="pixel-box-sm mt-3 w-full bg-[#FFF2F7] p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="text-left min-w-0">
                  <p className="font-pixel-ui text-[10px] font-bold text-[#E03A76]">
                    {isPlayingMusic ? "♪ SEDANG DIPUTAR..." : "♪ LAGU UNTUK NISA"}
                  </p>
                  <p className="font-pixel-body text-sm font-bold text-[#5A1132] truncate">
                    Stephen Sanchez — Until I Found You
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onToggleMusic}
                  className="pixel-btn shrink-0 bg-[#E03A76] text-white px-3.5 py-2 font-pixel-ui text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  {isPlayingMusic ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      PAUSE
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      PUTAR
                    </>
                  )}
                </button>
              </div>

              {/* Animated pixel equalizer bars */}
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
                    className="w-2.5 bg-[#E03A76] border border-[#7A1942]"
                  />
                ))}
              </div>

              {musicBlocked && !isPlayingMusic && (
                <p className="font-pixel-body mt-2 text-xs font-bold text-[#C82362]">
                  Klik tombol PUTAR di atas untuk dengerin lagunya yaa 🎵💖
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onReplayAll}
              className="pixel-btn mt-4 w-full bg-white text-[#7A1942] py-2.5 px-4 font-pixel-ui text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              ULANGI DARI AWAL ☀️
            </button>
          </div>
        </motion.section>

        {/* Subtle Footer */}
        <footer className="mt-4 flex items-center justify-center gap-3 font-pixel-ui text-[10px] text-[#9E5272]">
          <span>LOVE YOU ALWAYS, ROPID ♥</span>
          <span>•</span>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1 hover:text-[#E03A76] transition"
          >
            <LockKeyhole className="w-3 h-3" />
            ADMIN
          </Link>
        </footer>
      </div>
    </div>
  );
}
