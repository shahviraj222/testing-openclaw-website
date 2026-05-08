import { NextRequest, NextResponse } from "next/server";
import { parseNaturalTask } from "@/lib/parser";

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();
    const cleanText = String(text || "").trim();

    if (!cleanText) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }

    return NextResponse.json(parseNaturalTask(cleanText));
  } catch {
    return NextResponse.json({ error: "Failed to parse task text" }, { status: 500 });
  }
}
