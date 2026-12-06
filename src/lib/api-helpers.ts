import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getSupabaseAdminClient,
  isSupabaseAdminConfigured,
} from "@/lib/supabase";
import type { SupabaseClient } from "@supabase/supabase-js";

type AdminContextResult =
  | { ok: true; supabase: SupabaseClient }
  | { ok: false; response: NextResponse };

export async function requireAdminSupabase(): Promise<AdminContextResult> {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Sesi admin tidak valid atau belum login." },
        { status: 401 }
      ),
    };
  }

  if (!isSupabaseAdminConfigured()) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error:
            "Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di .env.local.",
        },
        { status: 503 }
      ),
    };
  }

  return {
    ok: true,
    supabase: getSupabaseAdminClient(),
  };
}
