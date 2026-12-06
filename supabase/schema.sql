-- Skema Database & Storage untuk Website "Gut Morning, Nisa"
-- Jalankan seluruh script ini di Supabase Dashboard -> SQL Editor -> New Query

create extension if not exists pgcrypto;

-- 1. Tabel slides (foto & kata-kata selamat pagi yang berganti-ganti)
create table if not exists public.slides (
  id uuid primary key default gen_random_uuid(),
  subtitle text not null default '',
  title text not null,
  caption text not null default '',
  image_url text not null,
  animation_style text not null default 'polaroid'
    check (animation_style in ('polaroid', 'zoom', 'slide', 'heart')),
  duration_ms integer not null default 5000
    check (duration_ms >= 1500 and duration_ms <= 30000),
  order_index integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. Tabel questions (pertanyaan pagi untuk pacar)
create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  prompt text not null,
  placeholder text not null default 'Tulis jawaban kamu di sini ya...',
  order_index integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 3. Tabel answers (jawaban yang dikirim pacar)
create table if not exists public.answers (
  id uuid primary key default gen_random_uuid(),
  question_id uuid references public.questions(id) on delete set null,
  question_text text not null,
  answer_text text not null,
  mood text,
  photo_url text,
  created_at timestamptz not null default now()
);

alter table public.answers add column if not exists photo_url text;

-- Index untuk query urutan & tanggal
create index if not exists idx_slides_active_order
  on public.slides (is_active, order_index, created_at);

create index if not exists idx_questions_active_order
  on public.questions (is_active, order_index, created_at);

create index if not exists idx_answers_created_at
  on public.answers (created_at desc);

-- 4. Aktifkan Row Level Security (RLS)
alter table public.slides enable row level security;
alter table public.questions enable row level security;
alter table public.answers enable row level security;

-- Policy slides: publik hanya bisa membaca slide yang aktif
drop policy if exists "Public can view active slides" on public.slides;
create policy "Public can view active slides"
  on public.slides
  for select
  to anon, authenticated
  using (is_active = true);

-- Policy questions: publik hanya bisa membaca pertanyaan yang aktif
drop policy if exists "Public can view active questions" on public.questions;
create policy "Public can view active questions"
  on public.questions
  for select
  to anon, authenticated
  using (is_active = true);

-- Policy answers: publik hanya bisa mengirim jawaban (insert).
-- Pembacaan & penghapusan jawaban dilakukan oleh backend Next.js (/api/admin/answers)
-- menggunakan SUPABASE_SERVICE_ROLE_KEY agar jawaban pacar tetap privat.
drop policy if exists "Public can submit morning answers" on public.answers;
create policy "Public can submit morning answers"
  on public.answers
  for insert
  to anon, authenticated
  with check (char_length(trim(answer_text)) > 0);

-- Hak akses PostgreSQL eksplisit agar anon, authenticated, dan service_role
-- dapat mengakses tabel sesuai kebijakan RLS di atas
grant usage on schema public to anon, authenticated, service_role;
grant select on table public.slides, public.questions to anon, authenticated;
grant insert on table public.answers to anon, authenticated;
grant all on table public.slides, public.questions, public.answers to service_role;

-- 5. Storage bucket untuk menyimpan foto-foto ucapan pagi
insert into storage.buckets (id, name, public)
values ('morning-photos', 'morning-photos', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can view morning photos" on storage.objects;
create policy "Public can view morning photos"
  on storage.objects
  for select
  to public
  using (bucket_id = 'morning-photos');

-- 6. Seed 3 pertanyaan awal (hanya jika tabel questions masih kosong)
insert into public.questions (prompt, placeholder, order_index, is_active)
select prompt, placeholder, order_index, true
from (
  values
    (
      'Tadi malam tidurnya nyenyak nggak, sayang? Mimpiin aku nggak? 🌙',
      'Ceritain dong tidur kamu semalam...',
      1
    ),
    (
      'Hari ini ada kegiatan atau hal seru apa yang mau kamu lakuin? ☀️',
      'Tulis rencana kamu hari ini ya...',
      2
    ),
    (
      'Ada pesan, request, atau kata-kata manis buat aku pagi ini? 💌',
      'Aku baca semua jawaban kamu lho...',
      3
    )
) as seed(prompt, placeholder, order_index)
where not exists (select 1 from public.questions);
