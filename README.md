# Gut Morning, Nisa ☀️💌

Website ucapan selamat pagi interaktif untuk pacar, lengkap dengan slideshow foto yang berganti-ganti dengan animasi halus, kata-kata manis per foto (contoh: foto senyum → *"Selamat Pagi"*, foto handsign love → *"Sayang ku"*), sesi pertanyaan interaktif, serta halaman `/admin` khusus untuk upload foto dan membaca semua jawaban dia.

## Teknologi yang Digunakan

1. **Next.js (App Router) + React + TypeScript** — Frontend UI sekaligus API backend & server-side logic.
2. **Tailwind CSS** — Desain responsif bergaya hangat pagi hari (*sunrise theme*), nyaman dibuka dari HP maupun laptop.
3. **Framer Motion** — Animasi pergantian foto (*Polaroid Bounce*, *Heart Pop*, *Dreamy Zoom*, *Smooth Slide*), animasi teks per kata, partikel hati melayang, dan transisi halaman.
4. **Supabase (Database & Storage)** — Menyimpan daftar foto/slide, pertanyaan, jawaban pacar, serta file foto di bucket `morning-photos`.
5. **Vercel** — Hosting & deployment otomatis setiap kali push ke GitHub.

---

## 1. Menjalankan di Lokal (Langsung Bisa Dicoba!)

Website sudah dilengkapi **Demo Mode** beserta ilustrasi placeholder, jadi kamu bisa langsung mencobanya sebelum menghubungkan Supabase:

```bash
npm run dev
```

*(Catatan khusus Windows PowerShell jika eksekusi skrip diblokir: gunakan `npm.cmd run dev`)*

Buka browser ke:
- **Halaman Pacar:** `http://localhost:3000`
- **Halaman Admin:** `http://localhost:3000/admin` (PIN default: `123456`, bisa diubah di `.env.local`)

---

## 2. Setup Supabase (Database & Storage Foto)

1. Buka [supabase.com](https://supabase.com), login, lalu buat **New Project**.
2. Masuk ke menu **SQL Editor → New Query**.
3. Copy seluruh isi file `supabase/schema.sql` dan klik **Run**. Script ini otomatis membuat:
   - Tabel `slides` (foto, judul, subtitle, caption, gaya animasi, durasi)
   - Tabel `questions` (daftar pertanyaan pagi, beserta 3 pertanyaan contoh)
   - Tabel `answers` (jawaban & mood dari pacar kamu)
   - Bucket Storage `morning-photos` (publik untuk dibaca website)
   - Kebijakan Row Level Security (RLS) sehingga jawaban pacar aman tidak bisa dilihat sembarang orang.
4. Masuk ke **Project Settings → API**, lalu salin nilai berikut ke file `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
ADMIN_PASSCODE=ganti_dengan_pin_rahasiamu
```

5. Restart server lokal (`npm run dev` / `npm.cmd run dev`).

---

## 3. Cara Mengisi Foto & Melihat Jawaban Pacar (`/admin`)

1. Buka `/admin` dan masukkan `ADMIN_PASSCODE` kamu.
2. Buka tab **Foto & Slide**:
   - Upload foto kamu (misal foto senyum, foto handsign love, dll).
   - Isi **Sub-judul** (contoh: `Selamat pagi cintaku ☀️`), **Judul Utama** (contoh: `Selamat Pagi` / `Sayang ku 🫶`), dan **Caption**.
   - Pilih gaya animasi (`Polaroid`, `Heart Pop`, `Zoom`, atau `Slide`) dan klik **Simpan Slide Foto**.
3. Buka tab **Pertanyaan** untuk menambah atau mengedit pertanyaan pagi.
4. Buka tab **Jawaban Masuk** kapan pun untuk membaca semua jawaban & mood yang dikirim pacar kamu (lengkap dengan waktu WIB).

---

## 4. Deploy Otomatis ke Vercel dari GitHub

1. Push project ini ke repository GitHub kamu:
   ```bash
   git add .
   git commit -m "Initial setup Gut Morning Nisa"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO-KAMU.git
   git push -u origin main
   ```
   *(File `.env.local` otomatis diabaikan oleh `.gitignore`, sehingga kunci rahasia kamu aman tidak ikut ter-push ke GitHub.)*
2. Buka [vercel.com](https://vercel.com), klik **Add New → Project**, lalu import repository GitHub tersebut.
3. Di bagian **Environment Variables**, masukkan 4 variabel dari `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_PASSCODE`
4. Klik **Deploy**. Setelah selesai, kamu akan mendapatkan link `.vercel.app` yang bisa langsung kamu kirimkan ke pacar kamu setiap pagi! ☀️❤️
