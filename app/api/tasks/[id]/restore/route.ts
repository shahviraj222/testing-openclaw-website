import { NextResponse } from "next/server";
import { restoreTask } from "@/lib/tasks";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    return NextResponse.json(await restoreTask(id));
  } catch {
    return NextResponse.json({ error: "Failed to restore task" }, { status: 400 });
  }
}
