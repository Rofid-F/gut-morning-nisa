import type { Question, Slide } from "@/types/morning";

export const DEMO_SLIDES: Slide[] = [
  {
    id: "demo-slide-1",
    subtitle: "Selamat pagi cintaku ☀️",
    title: "Selamat Pagi",
    caption:
      "Bangun tidur langsung senyum ya, biar hari kamu secerah pagi ini.",
    image_url: "/placeholders/smile.svg",
    animation_style: "polaroid",
    duration_ms: 5000,
    order_index: 1,
    is_active: true,
  },
  {
    id: "demo-slide-2",
    subtitle: "Khusus buat kamu",
    title: "Sayang ku 🫶",
    caption:
      "Ini handsign love dari aku buat nemenin pagi kamu hari ini.",
    image_url: "/placeholders/love-hand.svg",
    animation_style: "heart",
    duration_ms: 5200,
    order_index: 2,
    is_active: true,
  },
  {
    id: "demo-slide-3",
    subtitle: "Jangan lupa sarapan ya",
    title: "Semangat Hari Ini ✨",
    caption:
      "Kalau capek bilang aku ya, aku selalu ada buat kamu.",
    image_url: "/placeholders/morning-sun.svg",
    animation_style: "zoom",
    duration_ms: 5000,
    order_index: 3,
    is_active: true,
  },
];

export const DEMO_QUESTIONS: Question[] = [
  {
    id: "demo-question-1",
    prompt: "Tadi malam tidurnya nyenyak nggak, sayang? Mimpiin aku nggak? 🌙",
    placeholder: "Ceritain dong tidur kamu semalam...",
    order_index: 1,
    is_active: true,
  },
  {
    id: "demo-question-2",
    prompt: "Hari ini ada kegiatan atau hal seru apa yang mau kamu lakuin? ☀️",
    placeholder: "Tulis rencana kamu hari ini ya...",
    order_index: 2,
    is_active: true,
  },
  {
    id: "demo-question-3",
    prompt: "Ada pesan, request, atau kata-kata manis buat aku pagi ini? 💌",
    placeholder: "Aku baca semua jawaban kamu lho...",
    order_index: 3,
    is_active: true,
  },
];
