import { endOfWeek, startOfWeek, subDays } from "date-fns";
import { prisma } from "./prisma";
import { isTaskPriority, isTaskStatus, TaskPriority, TaskStatus } from "@/lib/constants";
import { removeOpenClawReminder, scheduleOpenClawReminder } from "./openclaw-reminders";
import { parseNaturalTask, todayRange } from "./parser";

type TaskInput = {
  title: string;
  description?: string | null;
  category?: string | null;
  priority?: TaskPriority | string | null;
  status?: TaskStatus | string | null;
  dueDate?: string | Date | null;
  reminderTime?: string | Date | null;
  reminderMode?: string | null;
  sourceText?: string | null;
};
const MAX_TITLE_LENGTH = 160;
const MAX_DESCRIPTION_LENGTH = 2000;
const MAX_CATEGORY_LENGTH = 40;

const toDate = (value?: string | Date | null) => {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const cleanText = (value: unknown, fallback = "") => String(value ?? fallback).trim();
const clamp = (value: string, max: number) => value.slice(0, max);
const cleanPriority = (value: unknown): TaskPriority => isTaskPriority(value) ? value : TaskPriority.MEDIUM;
const cleanStatus = (value: unknown): TaskStatus => isTaskStatus(value) ? value : TaskStatus.PENDING;

export function validateTaskInput(input: Partial<TaskInput>) {
  const title = clamp(cleanText(input.title), MAX_TITLE_LENGTH);
  if (!title) throw new Error("Title is required");
  return {
    title,
    description: input.description ? clamp(cleanText(input.description), MAX_DESCRIPTION_LENGTH) : null,
    category: clamp(cleanText(input.category, "Other") || "Other", MAX_CATEGORY_LENGTH),
    priority: cleanPriority(input.priority),
    status: cleanStatus(input.status),
    dueDate: toDate(input.dueDate),
    reminderTime: toDate(input.reminderTime),
    reminderMode: input.reminderMode ? clamp(cleanText(input.reminderMode), 40) : null,
    sourceText: input.sourceText ? clamp(cleanText(input.sourceText), 1000) : null,
  };
};
export async function createTask(input: TaskInput) {
  const data = validateTaskInput(input);
  const task = await prisma.task.create({ data: {
    ...data,
    completedAt: data.status === TaskStatus.COMPLETED ? new Date() : null,
  }});
  const reminderJobId = await scheduleOpenClawReminder(task);
  if (!reminderJobId) return task;
  return prisma.task.update({ where: { id: task.id }, data: { reminderJobId } });
}
export async function createTaskFromNaturalText(text: string) { return createTask(parseNaturalTask(text)); }
export async function updateTask(id: string, input: Partial<TaskInput>) {
  const status = input.status && isTaskStatus(input.status) ? input.status : undefined;
  const existing = await prisma.task.findFirst({ where: { id, deletedAt: null } });
  if (!existing) throw new Error("Task not found");
  const nextTitle = input.title !== undefined ? clamp(cleanText(input.title), MAX_TITLE_LENGTH) : undefined;
  if (nextTitle !== undefined && !nextTitle) throw new Error("Title is required");
  const reminderRelevantChanged =
    input.title !== undefined ||
    input.description !== undefined ||
    input.category !== undefined ||
    input.priority !== undefined ||
    input.dueDate !== undefined ||
    input.reminderTime !== undefined ||
    status !== undefined;
  if (reminderRelevantChanged) await removeOpenClawReminder(existing.reminderJobId);
  const task = await prisma.task.update({ where: { id }, data: {
    ...(nextTitle !== undefined ? { title: nextTitle } : {}),
    ...(input.description !== undefined ? { description: input.description ? clamp(cleanText(input.description), MAX_DESCRIPTION_LENGTH) : null } : {}),
    ...(input.category !== undefined ? { category: clamp(cleanText(input.category, "Other") || "Other", MAX_CATEGORY_LENGTH) } : {}),
    ...(input.priority !== undefined ? { priority: cleanPriority(input.priority) } : {}),
    ...(status !== undefined ? { status } : {}),
    ...(input.dueDate !== undefined ? { dueDate: toDate(input.dueDate) } : {}),
    ...(input.reminderTime !== undefined ? { reminderTime: toDate(input.reminderTime), reminderJobId: null } : {}),
    ...(input.reminderMode !== undefined ? { reminderMode: input.reminderMode || null } : {}),
    ...(status === TaskStatus.COMPLETED ? { completedAt: new Date(), reminderJobId: null } : {}),
    ...(status && status !== TaskStatus.COMPLETED ? { completedAt: null } : {}),
  }});
  if (!reminderRelevantChanged) return task;
  const reminderJobId = await scheduleOpenClawReminder(task);
  if (!reminderJobId) return task;
  return prisma.task.update({ where: { id }, data: { reminderJobId } });
}
export async function listTasks(filters: { status?: string; priority?: string; category?: string; q?: string; due?: string }) {
  const now = new Date(); const { start, end } = todayRange(now);
  const q = filters.q ? clamp(cleanText(filters.q), 120) : undefined;
  return prisma.task.findMany({ where: {
    deletedAt: null,
    ...(isTaskStatus(filters.status) ? { status: filters.status } : {}),
    ...(isTaskPriority(filters.priority) ? { priority: filters.priority } : {}),
    ...(filters.category ? { category: filters.category } : {}),
    ...(q ? { OR: [{ title: { contains: q } }, { description: { contains: q } }] } : {}),
    ...(filters.due === "today" ? { dueDate: { gte: start, lte: end } } : {}),
    ...(filters.due === "overdue" ? { dueDate: { lt: now }, status: { not: TaskStatus.COMPLETED } } : {}),
    ...(filters.due === "week" ? { dueDate: { gte: startOfWeek(now), lte: endOfWeek(now) } } : {}),
    ...(filters.due === "none" ? { dueDate: null } : {}),
  }, orderBy: [{ status: "asc" }, { dueDate: "asc" }, { createdAt: "desc" }] });
}
export async function getDashboard() {
  const now = new Date(); const { start, end } = todayRange(now);
  const [pending, dueToday, overdue, highPriority, recentCompleted, total] = await Promise.all([
    prisma.task.count({ where: { deletedAt: null, status: { not: TaskStatus.COMPLETED } } }),
    prisma.task.count({ where: { deletedAt: null, dueDate: { gte: start, lte: end }, status: { not: TaskStatus.COMPLETED } } }),
    prisma.task.count({ where: { deletedAt: null, dueDate: { lt: now }, status: { not: TaskStatus.COMPLETED } } }),
    prisma.task.count({ where: { deletedAt: null, priority: TaskPriority.HIGH, status: { not: TaskStatus.COMPLETED } } }),
    prisma.task.findMany({ where: { deletedAt: null, completedAt: { gte: subDays(now, 7) } }, orderBy: { completedAt: "desc" }, take: 5 }),
    prisma.task.count({ where: { deletedAt: null } }),
  ]);
  return { pending, dueToday, overdue, highPriority, recentCompleted, total };
}

export async function softDeleteTask(id: string) {
  const task = await prisma.task.findFirst({ where: { id, deletedAt: null } });
  if (task?.reminderJobId) await removeOpenClawReminder(task.reminderJobId);
  return prisma.task.update({ where: { id }, data: { deletedAt: new Date(), reminderJobId: null } });
}

export async function restoreTask(id: string) {
  const task = await prisma.task.update({ where: { id }, data: { deletedAt: null } });
  const reminderJobId = await scheduleOpenClawReminder(task);
  if (!reminderJobId) return task;
  return prisma.task.update({ where: { id }, data: { reminderJobId } });
}
