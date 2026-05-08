import { NextRequest, NextResponse } from "next/server";
import { createTask, listTasks } from "@/lib/tasks";

export async function GET(request: NextRequest) {
  try {
    const params = request.nextUrl.searchParams;
    const tasks = await listTasks({
      status: params.get("status") || undefined,
      priority: params.get("priority") || undefined,
      category: params.get("category") || undefined,
      q: params.get("q") || undefined,
      due: params.get("due") || undefined,
    });
    return NextResponse.json(tasks);
  } catch {
    return NextResponse.json({ error: "Failed to fetch tasks" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const title = String(body.title || "").trim();

    if (!title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const task = await createTask({ ...body, title });
    return NextResponse.json(task, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create task";
    console.error("Failed to create task", error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
