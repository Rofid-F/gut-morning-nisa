import type { Metadata } from "next";
import { Fredoka, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "A Little Love To Start Your Day — Untuk Nisa 💙",
  description:
    "Ucapan selamat pagi tema biru penuh animasi spesial dari Rofid untuk Nisa tersayang.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${fredoka.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col sky-dream-bg text-[#0F2A5F] selection:bg-[#60A5FA] selection:text-white">
        {children}
      </body>
    </html>
  );
}
