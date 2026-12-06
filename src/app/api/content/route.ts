import { NextResponse } from "next/server";
import { loadMorningContent } from "@/lib/content-loader";

export async function GET() {
  const content = await loadMorningContent();
  return NextResponse.json(content, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
