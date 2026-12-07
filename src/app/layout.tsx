import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Patrick_Hand,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const patrickHand = Patrick_Hand({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: "400",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "pagiii nicaaa 💙",
  description: "ucapan selamat pagi dari ropid buat nicaaa",
  icons: {
    icon: "/blue-heart.svg?v=2",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${bricolage.variable} ${patrickHand.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col notebook-blue-bg text-[#162447] selection:bg-[#93C5FD] selection:text-[#162447]">
        {children}
      </body>
    </html>
  );
}
