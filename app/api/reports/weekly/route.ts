import { NextResponse } from "next/server";
import { weeklyReport } from "@/lib/reports";

export async function GET() {
  try {
    return NextResponse.json(await weeklyReport());
  } catch {
    return NextResponse.json({ error: "Failed to build weekly report" }, { status: 500 });
  }
}
