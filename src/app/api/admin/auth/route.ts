import { NextResponse } from "next/server";
import {
  clearAdminSessionCookie,
  createAdminSessionCookie,
  isAdminAuthenticated,
  verifyPasscode,
} from "@/lib/admin-auth";
import { isSupabaseAdminConfigured } from "@/lib/supabase";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({
    authenticated,
    supabaseAdminReady: isSupabaseAdminConfigured(),
  });
}

export async function POST(request: Request) {
  let body: { passcode?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak valid." },
      { status: 400 }
    );
  }

  const passcode = typeof body.passcode === "string" ? body.passcode : "";
  if (!verifyPasscode(passcode)) {
    return NextResponse.json(
      { error: "PIN / Passcode salah. Coba lagi ya!" },
      { status: 401 }
    );
  }

  await createAdminSessionCookie();
  return NextResponse.json({
    authenticated: true,
    supabaseAdminReady: isSupabaseAdminConfigured(),
  });
}

export async function DELETE() {
  await clearAdminSessionCookie();
  return NextResponse.json({ authenticated: false });
}
