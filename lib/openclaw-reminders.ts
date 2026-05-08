import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { TaskStatus } from "@/lib/constants";

const execFileAsync = promisify(execFile);

const OPENCLAW_CLI = process.env.TASKCLAW_OPENCLAW_CLI || "openclaw";
const REMINDER_CHANNEL = process.env.TASKCLAW_REMINDER_CHANNEL;
const REMINDER_CHANNEL_KIND = process.env.TASKCLAW_REMINDER_CHANNEL_KIND || "discord";

type ReminderTask = {
  id: string;
  title: string;
  description?: string | null;
  priority?: string | null;
  category?: string | null;
  status?: string | null;
  dueDate?: Date | string | null;
  reminderTime?: Date | string | null;
  reminderJobId?: string | null;
};

function toDate(value?: Date | string | null) {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function compact(value: string, max = 260) {
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}

function reminderMessage(task: ReminderTask, reminderAt: Date) {
  const lines = [
    `Reminder: TaskClaw task is due for attention.`,
    `Task: ${task.title}`,
    `Priority: ${task.priority || "MEDIUM"}`,
    `Category: ${task.category || "Other"}`,
    `Reminder time: ${reminderAt.toLocaleString("en-IN", { timeZone: "Asia/Calcutta" })}`,
  ];

  const dueDate = toDate(task.dueDate);
  if (dueDate) lines.push(`Due date: ${dueDate.toLocaleString("en-IN", { timeZone: "Asia/Calcutta" })}`);
  if (task.description) lines.push(`Notes: ${compact(task.description)}`);

  return `${lines.join("\n")}\n\nReply concisely with this reminder only. Do not add extra analysis.`;
}

export async function removeOpenClawReminder(jobId?: string | null) {
  if (!jobId) return;
  try {
    await execFileAsync(OPENCLAW_CLI, ["cron", "remove", jobId, "--json"], { timeout: 30_000 });
  } catch (error) {
    console.warn("TaskClaw reminder cleanup failed", { jobId, error });
  }
}

export async function scheduleOpenClawReminder(task: ReminderTask) {
  const reminderAt = toDate(task.reminderTime);
  if (!reminderAt || reminderAt.getTime() <= Date.now() || task.status === TaskStatus.COMPLETED) return null;

  if (!REMINDER_CHANNEL) {
    console.warn("TaskClaw reminder skipped: TASKCLAW_REMINDER_CHANNEL is not configured");
    return null;
  }

  const { stdout } = await execFileAsync(
    OPENCLAW_CLI,
    [
      "cron",
      "add",
      "--json",
      "--name",
      compact(`TaskClaw reminder: ${task.title}`, 80),
      "--at",
      reminderAt.toISOString(),
      "--session",
      "isolated",
      "--agent",
      "main",
      "--message",
      reminderMessage(task, reminderAt),
      "--announce",
      "--channel",
      REMINDER_CHANNEL_KIND,
      "--to",
      REMINDER_CHANNEL,
      "--delete-after-run",
      "--best-effort-deliver",
      "--light-context",
      "--timeout-seconds",
      "60",
    ],
    { timeout: 30_000 }
  );

  const parsed = JSON.parse(stdout) as { id?: string; jobId?: string };
  return parsed.jobId || parsed.id || null;
}
