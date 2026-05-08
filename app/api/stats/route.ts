import { NextResponse } from "next/server";
import { getDashboard } from "@/lib/tasks";

export async function GET() {
  try {
    const stats = await getDashboard();
    return NextResponse.json({
      total: stats.total,
      pending: stats.pending,
      dueToday: stats.dueToday,
      overdue: stats.overdue,
      highPriority: stats.highPriority,
    });
  } catch {
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}
