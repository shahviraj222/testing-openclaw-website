import { addDays, addHours, endOfDay, nextFriday, setHours, setMinutes, startOfDay } from "date-fns";
import { TaskPriority, TaskStatus } from "@/lib/constants";

export type ParsedTaskInput = {
  title: string;
  description?: string | null;
  category: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate?: Date | null;
  reminderTime?: Date | null;
  reminderMode?: string | null;
  confidence: number;
  sourceText: string;
};

const categoryRules: Array<[string, RegExp]> = [
  ["Work", /client|meeting|project|report|invoice|email|office|startup|bug|deploy|code/i],
  ["Study", /assignment|exam|professor|class|lecture|study|homework|submit/i],
  ["Finance", /bill|payment|invoice|bank|tax|rent|electricity/i],
  ["Health", /doctor|medicine|gym|exercise|health|appointment/i],
  ["Personal", /family|buy|clean|home|personal|laptop|call/i],
];

function parseTime(text: string, base: Date): Date {
  const match = text.match(/(?:at\s*)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i);
  if (!match) return setHours(setMinutes(base, 0), 17);
  let hour = Number(match[1]);
  const minute = match[2] ? Number(match[2]) : 0;
  const meridiem = match[3]?.toLowerCase();
  if (meridiem === "pm" && hour < 12) hour += 12;
  if (meridiem === "am" && hour === 12) hour = 0;
  return setHours(setMinutes(base, minute), hour);
}

export function parseDueDate(text: string, now = new Date()): Date | null {
  const lower = text.toLowerCase();
  let base: Date | null = null;
  if (/today/.test(lower)) base = now;
  else if (/tomorrow/.test(lower)) base = addDays(now, 1);
  else if (/friday/.test(lower)) base = nextFriday(now);
  else if (/next week/.test(lower)) base = addDays(now, 7);
  else {
    const isoLike = lower.match(/(\d{4}-\d{1,2}-\d{1,2})/);
    if (isoLike) base = new Date(isoLike[1]);
  }
  if (!base) return null;
  return /\d{1,2}(?::\d{2})?\s*(am|pm)|at\s*\d{1,2}/i.test(text) ? parseTime(text, base) : endOfDay(base);
}

export function detectPriority(text: string, dueDate?: Date | null, now = new Date()): TaskPriority {
  const lower = text.toLowerCase();
  if (/urgent|asap|immediately|deadline|submit|exam|bill|payment/.test(lower)) return TaskPriority.HIGH;
  if (dueDate && dueDate.getTime() - now.getTime() <= 24 * 60 * 60 * 1000) return TaskPriority.HIGH;
  if (/meeting|call|prepare|review|send|tomorrow|today/.test(lower)) return TaskPriority.MEDIUM;
  if (/someday|this month|later|clean|organize/.test(lower)) return TaskPriority.LOW;
  return TaskPriority.MEDIUM;
}
export function detectCategory(text: string): string {
  return categoryRules.find(([, rule]) => rule.test(text))?.[0] ?? "Other";
}
export function makeTitle(text: string): string {
  return text
    .replace(/^remind me to\s+/i, "")
    .replace(/^todo:\s*/i, "")
    .replace(/\s+by\s+(today|tomorrow|friday|next week).*$/i, "")
    .replace(/\s+at\s+\d{1,2}(:\d{2})?\s*(am|pm)?/i, "")
    .trim()
    .replace(/^./, (c) => c.toUpperCase()) || "Untitled task";
}
export function parseNaturalTask(text: string, now = new Date()): ParsedTaskInput {
  const dueDate = parseDueDate(text, now);
  const reminderTime = dueDate ? addHours(dueDate, -1) : null;
  return {
    title: makeTitle(text),
    description: null,
    category: detectCategory(text),
    priority: detectPriority(text, dueDate, now),
    status: TaskStatus.PENDING,
    dueDate,
    reminderTime,
    reminderMode: reminderTime ? "1_hour" : null,
    confidence: dueDate ? 0.78 : 0.58,
    sourceText: text,
  };
}
export function todayRange(now = new Date()) {
  return { start: startOfDay(now), end: endOfDay(now) };
}
