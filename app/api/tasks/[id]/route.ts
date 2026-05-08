import { NextRequest, NextResponse } from "next/server";
import { softDeleteTask, updateTask } from "@/lib/tasks";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const task = await updateTask(id, body);
    return NextResponse.json(task);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update task";
    const status = message === "Task not found" ? 404 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const existing = await prisma.task.findFirst({ 
      where: { id, deletedAt: null },
      select: { id: true }
    });
    
    if (!existing) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }
    
    await softDeleteTask(id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete task" }, { status: 500 });
  }
}
