import { NextResponse } from "next/server";
import { dailySummary } from "@/lib/reports";

export async function GET() {
  try {
    return NextResponse.json(await dailySummary());
  } catch {
    return NextResponse.json({ error: "Failed to build daily summary" }, { status: 500 });
  }
}
