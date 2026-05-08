import { endOfDay, endOfWeek, startOfDay, startOfWeek } from "date-fns";
import { prisma } from "./prisma";
import { TaskPriority, TaskStatus } from "@/lib/constants";
export async function dailySummary(now = new Date()) {
  const start = startOfDay(now), end = endOfDay(now);
  const [highPriority, dueToday, overdue, pendingCount] = await Promise.all([
    prisma.task.findMany({ where: { deletedAt: null, priority: TaskPriority.HIGH, status: { not: TaskStatus.COMPLETED } }, orderBy: { dueDate: "asc" } }),
    prisma.task.findMany({ where: { deletedAt: null, dueDate: { gte: start, lte: end }, status: { not: TaskStatus.COMPLETED } }, orderBy: { dueDate: "asc" } }),
    prisma.task.findMany({ where: { deletedAt: null, dueDate: { lt: now }, status: { not: TaskStatus.COMPLETED } }, orderBy: { dueDate: "asc" } }),
    prisma.task.count({ where: { deletedAt: null, status: { not: TaskStatus.COMPLETED } } }),
  ]);
  return { pendingCount, highPriority, dueToday, overdue };
}
export async function weeklyReport(now = new Date()) {
  const start = startOfWeek(now), end = endOfWeek(now);
  const [created, completed, pending, overdue, categories] = await Promise.all([
    prisma.task.count({ where: { deletedAt: null, createdAt: { gte: start, lte: end } } }),
    prisma.task.count({ where: { deletedAt: null, completedAt: { gte: start, lte: end } } }),
    prisma.task.count({ where: { deletedAt: null, status: { not: TaskStatus.COMPLETED } } }),
    prisma.task.count({ where: { deletedAt: null, dueDate: { lt: now }, status: { not: TaskStatus.COMPLETED } } }),
    prisma.task.groupBy({ by: ["category"], where: { deletedAt: null }, _count: { category: true }, orderBy: { _count: { category: "desc" } } }),
  ]);
  return { created, completed, pending, overdue, mostActiveCategory: categories[0]?.category ?? "None", categories };
}
