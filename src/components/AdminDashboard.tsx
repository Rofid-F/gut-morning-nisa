"use client";

import {
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  HelpCircle,
  ImagePlus,
  Images,
  Loader2,
  Lock,
  LogOut,
  MessageSquareHeart,
  Plus,
  RefreshCw,
  Trash2,
  Upload,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type {
  AnimationStyle,
  Answer,
  Question,
  Slide,
} from "@/types/morning";

type TabKey = "answers" | "slides" | "questions";

const ANIMATION_LABELS: Record<AnimationStyle, string> = {
  polaroid: "Polaroid Bounce",
  heart: "Heart Pop ❤️",
  zoom: "Dreamy Zoom ✨",
  slide: "Smooth Slide ➡️",
};

function formatWibDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta",
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

export default function AdminDashboard() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [supabaseAdminReady, setSupabaseAdminReady] = useState(false);

  const [passcode, setPasscode] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<TabKey>("answers");
  const [statusBanner, setStatusBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Data states
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [slides, setSlides] = useState<Slide[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // New slide form states
  const [slideSubtitle, setSlideSubtitle] = useState("Selamat pagi cintaku ☀️");
  const [slideTitle, setSlideTitle] = useState("");
  const [slideCaption, setSlideCaption] = useState("");
  const [slideImageUrl, setSlideImageUrl] = useState("");
  const [slideAnim, setSlideAnim] = useState<AnimationStyle>("polaroid");
  const [slideDuration, setSlideDuration] = useState(5000);
  const [slideOrder, setSlideOrder] = useState(1);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [savingSlide, setSavingSlide] = useState(false);

  // New question form states
  const [questionPrompt, setQuestionPrompt] = useState("");
  const [questionPlaceholder, setQuestionPlaceholder] = useState(
    "Tulis jawaban kamu di sini ya..."
  );
  const [questionOrder, setQuestionOrder] = useState(1);
  const [savingQuestion, setSavingQuestion] = useState(false);

  const fetchAllAdminData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [ansRes, slideRes, qRes] = await Promise.all([
        fetch("/api/admin/answers"),
        fetch("/api/admin/slides"),
        fetch("/api/admin/questions"),
      ]);

      if (ansRes.ok) {
        const ansData = await ansRes.json();
        setAnswers(ansData.answers ?? []);
      }
      if (slideRes.ok) {
        const slideData = await slideRes.json();
        const loadedSlides = (slideData.slides ?? []) as Slide[];
        setSlides(loadedSlides);
        setSlideOrder(loadedSlides.length + 1);
      }
      if (qRes.ok) {
        const qData = await qRes.json();
        const loadedQuestions = (qData.questions ?? []) as Question[];
        setQuestions(loadedQuestions);
        setQuestionOrder(loadedQuestions.length + 1);
      }
    } catch {
      setStatusBanner({
        type: "error",
        text: "Gagal memuat data dari server.",
      });
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function checkAuth() {
      try {
        const res = await fetch("/api/admin/auth");
        const data = await res.json();
        if (!active) return;
        setAuthenticated(Boolean(data.authenticated));
        setSupabaseAdminReady(Boolean(data.supabaseAdminReady));
        if (data.authenticated && data.supabaseAdminReady) {
          fetchAllAdminData();
        }
      } catch {
        // ignore
      } finally {
        if (active) setCheckingAuth(false);
      }
    }
    checkAuth();
    return () => {
      active = false;
    };
  }, [fetchAllAdminData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "PIN salah.");
        return;
      }
      setAuthenticated(true);
      setSupabaseAdminReady(Boolean(data.supabaseAdminReady));
      setPasscode("");
      if (data.supabaseAdminReady) {
        fetchAllAdminData();
      }
    } catch {
      setLoginError("Gagal menghubungi server.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setAnswers([]);
    setSlides([]);
    setQuestions([]);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingPhoto(true);
    setStatusBanner(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusBanner({
          type: "error",
          text: data.error || "Gagal mengupload foto.",
        });
        return;
      }
      setSlideImageUrl(data.url);
      setStatusBanner({
        type: "success",
        text: "Foto berhasil diupload ke Supabase Storage!",
      });
    } catch {
      setStatusBanner({
        type: "error",
        text: "Terjadi kesalahan saat upload foto.",
      });
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleCreateSlide = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusBanner(null);

    if (!slideTitle.trim() || !slideImageUrl.trim()) {
      setStatusBanner({
        type: "error",
        text: "Upload foto (atau isi URL foto) dan isi judul kata-kata terlebih dahulu.",
      });
      return;
    }

    setSavingSlide(true);
    try {
      const res = await fetch("/api/admin/slides", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subtitle: slideSubtitle,
          title: slideTitle,
          caption: slideCaption,
          image_url: slideImageUrl,
          animation_style: slideAnim,
          duration_ms: slideDuration,
          order_index: slideOrder,
          is_active: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusBanner({
          type: "error",
          text: data.error || "Gagal menyimpan slide.",
        });
        return;
      }
      setSlideTitle("");
      setSlideCaption("");
      setSlideImageUrl("");
      setStatusBanner({
        type: "success",
        text: "Slide foto baru berhasil ditambahkan!",
      });
      await fetchAllAdminData();
    } catch {
      setStatusBanner({ type: "error", text: "Gagal menyimpan slide." });
    } finally {
      setSavingSlide(false);
    }
  };

  const toggleSlideActive = async (slide: Slide) => {
    const res = await fetch(`/api/admin/slides/${slide.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: !slide.is_active }),
    });
    if (res.ok) {
      fetchAllAdminData();
    }
  };

  const deleteSlide = async (id: string) => {
    const res = await fetch(`/api/admin/slides/${id}`, { method: "DELETE" });
    if (res.ok) {
      setSlides((prev) => prev.filter((s) => s.id !== id));
      setStatusBanner({ type: "success", text: "Slide dihapus." });
    }
  };

  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusBanner(null);
    if (!questionPrompt.trim()) {
      setStatusBanner({
        type: "error",
        text: "Tulis teks pertanyaannya terlebih dahulu.",
      });
      return;
    }

    setSavingQuestion(true);
    try {
      const res = await fetch("/api/admin/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: questionPrompt,
          placeholder: questionPlaceholder,
          order_index: questionOrder,
          is_active: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusBanner({
          type: "error",
          text: data.error || "Gagal menambah pertanyaan.",
        });
        return;
      }
      setQuestionPrompt("");
      setStatusBanner({
        type: "success",
        text: "Pertanyaan baru berhasil ditambahkan!",
      });
      await fetchAllAdminData();
    } catch {
      setStatusBanner({ type: "error", text: "Gagal menambah pertanyaan." });
    } finally {
      setSavingQuestion(false);
    }
  };

  const toggleQuestionActive = async (q: Question) => {
    const res = await fetch(`/api/admin/questions/${q.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: !q.is_active }),
    });
    if (res.ok) {
      fetchAllAdminData();
    }
  };

  const deleteQuestion = async (id: string) => {
    const res = await fetch(`/api/admin/questions/${id}`, { method: "DELETE" });
    if (res.ok) {
      setQuestions((prev) => prev.filter((q) => q.id !== id));
      setStatusBanner({ type: "success", text: "Pertanyaan dihapus." });
    }
  };

  const deleteAnswer = async (id: string) => {
    const res = await fetch(`/api/admin/answers/${id}`, { method: "DELETE" });
    if (res.ok) {
      setAnswers((prev) => prev.filter((a) => a.id !== id));
      setStatusBanner({ type: "success", text: "Jawaban dihapus." });
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-[#FFFBF5]">
        <Loader2 className="w-7 h-7 animate-spin text-[#E8636A]" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center px-4 bg-[#FFFBF5]">
        <div className="w-full max-w-sm rounded-[28px] bg-white p-7 shadow-lg border border-[#F5E1D6]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFE8DC] text-[#E8636A]">
            <Lock className="w-6 h-6" />
          </div>

          <h1 className="font-display mt-4 text-center text-2xl font-bold text-[#2E1F1B]">
            Panel Admin Khusus Kamu
          </h1>
          <p className="mt-1.5 text-center text-xs text-[#7D584F]">
            Masukkan PIN (`ADMIN_PASSCODE` di `.env.local`, default:{" "}
            <code className="rounded bg-[#FFF1E8] px-1.5 py-0.5 font-semibold">
              123456
            </code>
            ) untuk melihat jawaban pacar dan upload foto.
          </p>

          <form onSubmit={handleLogin} className="mt-5 space-y-3">
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Masukkan PIN admin..."
              className="w-full rounded-xl border border-[#ECD3C7] bg-[#FFFBF8] px-4 py-3 text-sm text-[#2E1F1B] focus:border-[#E8636A] focus:outline-none focus:ring-2 focus:ring-[#E8636A]/20"
              autoFocus
            />

            {loginError && (
              <p className="text-xs font-medium text-[#D64045]">{loginError}</p>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full rounded-xl bg-gradient-to-r from-[#E8636A] to-[#F49359] py-3 text-sm font-semibold text-white shadow-sm hover:brightness-105 disabled:opacity-70 transition cursor-pointer"
            >
              {loginLoading ? "Memeriksa..." : "Masuk Dashboard"}
            </button>
          </form>

          <Link
            href="/"
            className="mt-4 inline-flex w-full items-center justify-center gap-1.5 text-xs text-[#8A6258] hover:text-[#E8636A] transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Kembali ke Halaman Ucapan
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[#FFFBF5] px-4 py-6 sm:py-8">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white p-5 shadow-xs border border-[#F5E1D6]">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#2E1F1B]">
              Dashboard Gut Morning ☀️
            </h1>
            <p className="text-xs text-[#7D584F]">
              Kelola foto ucapan pagi, daftar pertanyaan, dan baca semua jawaban
              dia.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#ECD3C7] bg-[#FFF9F4] px-3.5 py-2 text-xs font-semibold text-[#5E3E37] hover:bg-[#FFF0E6] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Lihat Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#F3D2D2] bg-[#FFF5F5] px-3.5 py-2 text-xs font-semibold text-[#C9484E] hover:bg-[#FFE8E8] transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Keluar
            </button>
          </div>
        </header>

        {/* Supabase Setup Notice if not configured */}
        {!supabaseAdminReady && (
          <div className="rounded-3xl border border-[#F6CFA9] bg-[#FFF6EA] p-5 text-sm text-[#6E4427]">
            <h2 className="font-semibold text-[#B35C1E]">
              Supabase Belum Terhubung (Masih Mode Lokal / Demo)
            </h2>
            <p className="mt-1 text-xs leading-relaxed">
              Untuk menyimpan foto, pertanyaan, dan jawaban pacar secara permanen:
            </p>
            <ol className="mt-2 list-decimal pl-5 text-xs space-y-1">
              <li>
                Buat project gratis di <strong>supabase.com</strong>.
              </li>
              <li>
                Buka <strong>SQL Editor</strong> di Supabase lalu jalankan seluruh
                isi file <code>supabase/schema.sql</code>.
              </li>
              <li>
                Buka <strong>Project Settings → API</strong>, lalu salin{" "}
                <code>Project URL</code>, <code>anon public key</code>, dan{" "}
                <code>service_role key</code> ke file <code>.env.local</code>.
              </li>
              <li>Restart server Next.js (`npm run dev`).</li>
            </ol>
          </div>
        )}

        {/* Status Toast */}
        {statusBanner && (
          <div
            className={`rounded-2xl px-4 py-3 text-xs font-medium border ${
              statusBanner.type === "success"
                ? "bg-[#EFFBF3] border-[#BDE8CB] text-[#1E7541]"
                : "bg-[#FFF1F1] border-[#F4C4C4] text-[#B8383E]"
            }`}
          >
            {statusBanner.text}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("answers")}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
              activeTab === "answers"
                ? "bg-gradient-to-r from-[#E8636A] to-[#F49359] text-white shadow-xs"
                : "bg-white text-[#5E3E37] border border-[#F2DDD3] hover:bg-[#FFF5EE]"
            }`}
          >
            <MessageSquareHeart className="w-4 h-4" />
            Jawaban Masuk ({answers.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("slides")}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
              activeTab === "slides"
                ? "bg-gradient-to-r from-[#E8636A] to-[#F49359] text-white shadow-xs"
                : "bg-white text-[#5E3E37] border border-[#F2DDD3] hover:bg-[#FFF5EE]"
            }`}
          >
            <Images className="w-4 h-4" />
            Foto &amp; Slide ({slides.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("questions")}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
              activeTab === "questions"
                ? "bg-gradient-to-r from-[#E8636A] to-[#F49359] text-white shadow-xs"
                : "bg-white text-[#5E3E37] border border-[#F2DDD3] hover:bg-[#FFF5EE]"
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            Pertanyaan ({questions.length})
          </button>

          {supabaseAdminReady && (
            <button
              type="button"
              onClick={fetchAllAdminData}
              disabled={loadingData}
              className="ml-auto inline-flex items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2.5 text-xs font-semibold text-[#5E3E37] border border-[#F2DDD3] hover:bg-[#FFF5EE] transition cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loadingData ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
          )}
        </div>

        {/* TAB 1: ANSWERS */}
        {activeTab === "answers" && (
          <section className="space-y-3">
            {answers.length === 0 ? (
              <div className="rounded-3xl bg-white p-8 text-center border border-[#F5E1D6]">
                <p className="text-sm font-medium text-[#5E3E37]">
                  Belum ada jawaban yang masuk.
                </p>
                <p className="mt-1 text-xs text-[#8E695F]">
                  Nanti setiap kali pacar kamu mengisi pertanyaan pagi di halaman
                  utama, jawabannya akan muncul di sini.
                </p>
              </div>
            ) : (
              answers.map((ans) => (
                <div
                  key={ans.id}
                  className="rounded-3xl bg-white p-5 shadow-xs border border-[#F5E1D6] flex flex-col gap-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {ans.mood && (
                        <span className="rounded-full bg-[#FFE8DC] px-3 py-1 text-xs font-semibold text-[#C95159]">
                          Mood: {ans.mood}
                        </span>
                      )}
                      <span className="text-xs text-[#8E695F]">
                        {formatWibDate(ans.created_at)} WIB
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => deleteAnswer(ans.id)}
                      aria-label="Hapus jawaban"
                      className="rounded-lg p-1.5 text-[#B47A71] hover:bg-[#FFF0F0] hover:text-[#D64045] transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs font-semibold text-[#8E695F]">
                    {ans.question_text}
                  </p>
                  <p className="text-base font-medium text-[#2E1F1B] whitespace-pre-wrap">
                    &ldquo;{ans.answer_text}&rdquo;
                  </p>
                  {ans.photo_url && (
                    <div className="mt-2 flex flex-col gap-2">
                      <div className="relative h-64 w-52 overflow-hidden rounded-2xl border-2 border-[#E9B6C9] bg-[#FFF4F8]">
                        <Image
                          src={ans.photo_url}
                          alt="PAP dari Nisa"
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>
                      <a
                        href={ans.photo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-1 rounded-lg bg-[#FFE8DC] px-3 py-1 text-xs font-semibold text-[#C95159] hover:brightness-95 transition"
                      >
                        Buka Foto Full ↗
                      </a>
                    </div>
                  )}
                </div>
              ))
            )}
          </section>
        )}

        {/* TAB 2: SLIDES */}
        {activeTab === "slides" && (
          <section className="space-y-6">
            {/* Add Slide Form */}
            <form
              onSubmit={handleCreateSlide}
              className="rounded-3xl bg-white p-6 shadow-xs border border-[#F5E1D6] space-y-4"
            >
              <h2 className="font-display text-lg font-bold text-[#2E1F1B] flex items-center gap-2">
                <ImagePlus className="w-5 h-5 text-[#E8636A]" />
                Tambah Foto &amp; Ucapan Baru
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-[#5E3E37]">
                    1. Upload Foto Kamu
                  </label>
                  <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#ECCFC2] bg-[#FFFBF8] p-4 text-center cursor-pointer hover:bg-[#FFF4ED] transition">
                    {uploadingPhoto ? (
                      <Loader2 className="w-6 h-6 animate-spin text-[#E8636A]" />
                    ) : (
                      <Upload className="w-6 h-6 text-[#E8636A]" />
                    )}
                    <span className="mt-2 text-xs font-medium text-[#6E4F47]">
                      {uploadingPhoto
                        ? "Sedang mengupload ke Supabase..."
                        : "Klik untuk pilih foto (JPG / PNG / WebP, maks 5MB)"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      disabled={!supabaseAdminReady || uploadingPhoto}
                      className="hidden"
                    />
                  </label>

                  <div>
                    <label className="block text-xs font-semibold text-[#5E3E37]">
                      Atau tempel URL foto
                    </label>
                    <input
                      type="text"
                      value={slideImageUrl}
                      onChange={(e) => setSlideImageUrl(e.target.value)}
                      placeholder="https://... atau /placeholders/smile.svg"
                      className="mt-1 w-full rounded-xl border border-[#ECD3C7] bg-[#FFFBF8] px-3 py-2 text-xs focus:border-[#E8636A] focus:outline-none"
                    />
                  </div>

                  {slideImageUrl && (
                    <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-[#F2DDD3] bg-[#FFF4EB]">
                      <Image
                        src={slideImageUrl}
                        alt="Preview foto"
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#5E3E37]">
                      Sub-judul (teks kecil di atas)
                    </label>
                    <input
                      type="text"
                      value={slideSubtitle}
                      onChange={(e) => setSlideSubtitle(e.target.value)}
                      placeholder="Selamat pagi cintaku ☀️"
                      className="mt-1 w-full rounded-xl border border-[#ECD3C7] bg-[#FFFBF8] px-3 py-2 text-sm focus:border-[#E8636A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5E3E37]">
                      Judul Utama (kata-kata besar)
                    </label>
                    <input
                      type="text"
                      value={slideTitle}
                      onChange={(e) => setSlideTitle(e.target.value)}
                      placeholder="Contoh: Selamat Pagi / Sayang ku 🫶"
                      className="mt-1 w-full rounded-xl border border-[#ECD3C7] bg-[#FFFBF8] px-3 py-2 text-sm focus:border-[#E8636A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5E3E37]">
                      Caption / Pesan manis
                    </label>
                    <textarea
                      rows={2}
                      value={slideCaption}
                      onChange={(e) => setSlideCaption(e.target.value)}
                      placeholder="Ini foto senyum aku khusus buat kamu..."
                      className="mt-1 w-full rounded-xl border border-[#ECD3C7] bg-[#FFFBF8] px-3 py-2 text-sm focus:border-[#E8636A] focus:outline-none resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#5E3E37]">
                        Animasi
                      </label>
                      <select
                        value={slideAnim}
                        onChange={(e) =>
                          setSlideAnim(e.target.value as AnimationStyle)
                        }
                        className="mt-1 w-full rounded-xl border border-[#ECD3C7] bg-[#FFFBF8] px-2 py-2 text-xs focus:border-[#E8636A] focus:outline-none"
                      >
                        <option value="polaroid">Polaroid</option>
                        <option value="heart">Heart Pop</option>
                        <option value="zoom">Zoom</option>
                        <option value="slide">Slide</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#5E3E37]">
                        Durasi (ms)
                      </label>
                      <input
                        type="number"
                        min={1500}
                        max={30000}
                        step={500}
                        value={slideDuration}
                        onChange={(e) =>
                          setSlideDuration(Number(e.target.value) || 5000)
                        }
                        className="mt-1 w-full rounded-xl border border-[#ECD3C7] bg-[#FFFBF8] px-2.5 py-2 text-xs focus:border-[#E8636A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#5E3E37]">
                        Urutan
                      </label>
                      <input
                        type="number"
                        value={slideOrder}
                        onChange={(e) =>
                          setSlideOrder(Number(e.target.value) || 0)
                        }
                        className="mt-1 w-full rounded-xl border border-[#ECD3C7] bg-[#FFFBF8] px-2.5 py-2 text-xs focus:border-[#E8636A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={!supabaseAdminReady || savingSlide}
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E8636A] to-[#F49359] py-2.5 text-sm font-semibold text-white shadow-xs hover:brightness-105 disabled:opacity-50 transition cursor-pointer"
                  >
                    {savingSlide ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                    Simpan Slide Foto
                  </button>
                </div>
              </div>
            </form>

            {/* Existing Slides List */}
            <div className="grid gap-3 sm:grid-cols-2">
              {slides.map((slide) => (
                <div
                  key={slide.id}
                  className="rounded-3xl bg-white p-4 shadow-xs border border-[#F5E1D6] flex gap-3.5"
                >
                  <div className="relative h-28 w-22 shrink-0 overflow-hidden rounded-2xl bg-[#FFF4EB]">
                    <Image
                      src={slide.image_url}
                      alt={slide.title}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#FFF2E9] px-2 py-0.5 text-[10px] font-semibold text-[#C95159]">
                          #{slide.order_index} •{" "}
                          {ANIMATION_LABELS[slide.animation_style]}
                        </span>
                        <span
                          className={`text-[10px] font-semibold ${
                            slide.is_active ? "text-[#1E7541]" : "text-[#9E7B72]"
                          }`}
                        >
                          {slide.is_active ? "Aktif" : "Disembunyikan"}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] font-semibold text-[#E8636A] truncate">
                        {slide.subtitle}
                      </p>
                      <p className="font-display text-base font-bold text-[#2E1F1B] truncate">
                        {slide.title}
                      </p>
                      <p className="text-xs text-[#7D584F] line-clamp-2">
                        {slide.caption}
                      </p>
                    </div>

                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleSlideActive(slide)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#ECD3C7] px-2.5 py-1 text-[11px] font-medium text-[#5E3E37] hover:bg-[#FFF5EE] cursor-pointer"
                      >
                        {slide.is_active ? (
                          <>
                            <EyeOff className="w-3 h-3" /> Sembunyikan
                          </>
                        ) : (
                          <>
                            <Eye className="w-3 h-3" /> Tampilkan
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteSlide(slide.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#F3D2D2] px-2.5 py-1 text-[11px] font-medium text-[#C9484E] hover:bg-[#FFF0F0] cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" /> Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 3: QUESTIONS */}
        {activeTab === "questions" && (
          <section className="space-y-6">
            <form
              onSubmit={handleCreateQuestion}
              className="rounded-3xl bg-white p-6 shadow-xs border border-[#F5E1D6] space-y-3"
            >
              <h2 className="font-display text-lg font-bold text-[#2E1F1B] flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#E8636A]" />
                Tambah Pertanyaan Baru
              </h2>

              <div>
                <label className="block text-xs font-semibold text-[#5E3E37]">
                  Pertanyaan untuk Pacar
                </label>
                <input
                  type="text"
                  value={questionPrompt}
                  onChange={(e) => setQuestionPrompt(e.target.value)}
                  placeholder="Contoh: Pagi ini kangen aku nggak? 🥺"
                  className="mt-1 w-full rounded-xl border border-[#ECD3C7] bg-[#FFFBF8] px-3.5 py-2.5 text-sm focus:border-[#E8636A] focus:outline-none"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#5E3E37]">
                    Placeholder input
                  </label>
                  <input
                    type="text"
                    value={questionPlaceholder}
                    onChange={(e) => setQuestionPlaceholder(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#ECD3C7] bg-[#FFFBF8] px-3.5 py-2 text-sm focus:border-[#E8636A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5E3E37]">
                    Urutan
                  </label>
                  <input
                    type="number"
                    value={questionOrder}
                    onChange={(e) =>
                      setQuestionOrder(Number(e.target.value) || 0)
                    }
                    className="mt-1 w-full rounded-xl border border-[#ECD3C7] bg-[#FFFBF8] px-3.5 py-2 text-sm focus:border-[#E8636A] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={!supabaseAdminReady || savingQuestion}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E8636A] to-[#F49359] px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:brightness-105 disabled:opacity-50 transition cursor-pointer"
              >
                {savingQuestion ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Check className="w-4 h-4" />
                )}
                Simpan Pertanyaan
              </button>
            </form>

            <div className="space-y-2.5">
              {questions.map((q) => (
                <div
                  key={q.id}
                  className="rounded-2xl bg-white p-4 shadow-xs border border-[#F5E1D6] flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#FFF2E9] px-2.5 py-0.5 text-[11px] font-semibold text-[#C95159]">
                        #{q.order_index}
                      </span>
                      <span
                        className={`text-[11px] font-semibold ${
                          q.is_active ? "text-[#1E7541]" : "text-[#9E7B72]"
                        }`}
                      >
                        {q.is_active ? "Aktif" : "Nonaktif"}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#2E1F1B]">
                      {q.prompt}
                    </p>
                    <p className="text-xs text-[#8E695F]">{q.placeholder}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleQuestionActive(q)}
                      className="rounded-lg border border-[#ECD3C7] px-3 py-1.5 text-xs font-medium text-[#5E3E37] hover:bg-[#FFF5EE] cursor-pointer"
                    >
                      {q.is_active ? "Nonaktifkan" : "Aktifkan"}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteQuestion(q.id)}
                      className="rounded-lg border border-[#F3D2D2] px-3 py-1.5 text-xs font-medium text-[#C9484E] hover:bg-[#FFF0F0] cursor-pointer"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
