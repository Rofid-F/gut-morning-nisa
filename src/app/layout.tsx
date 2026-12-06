import type { Metadata } from "next";
import { Pixelify_Sans, Press_Start_2P, Silkscreen } from "next/font/google";
import "./globals.css";

const pressStart2P = Press_Start_2P({
  variable: "--font-pixel-display",
  subsets: ["latin"],
  weight: "400",
});

const silkscreen = Silkscreen({
  variable: "--font-pixel-ui",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const pixelifySans = Pixelify_Sans({
  variable: "--font-pixel-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "A Little Love To Start Your Day — Untuk Nisa 💖",
  description:
    "Ucapan selamat pagi tema pixel spesial dari Rofid untuk Nisa tersayang.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${pressStart2P.variable} ${silkscreen.variable} ${pixelifySans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pixel-grid-bg text-[#5A1132] selection:bg-[#FF8BB7] selection:text-white">
        {children}
      </body>
    </html>
  );
}
