import type { Metadata } from "next";
import AdminDashboard from "@/components/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin — Gut Morning, Nisa",
  description: "Kelola foto ucapan pagi, pertanyaan, dan baca jawaban pacar.",
};

export default function AdminPage() {
  return <AdminDashboard />;
}
