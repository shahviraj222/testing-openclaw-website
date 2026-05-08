import { prisma } from "@/lib/prisma";
import { TaskStatus } from "@/lib/constants";

const DISCORD_CHANNEL_ID = process.env.REMINDER_DISCORD_CHANNEL_ID;

export type ReminderJobStatus = "PENDING" | "SENT" | "CANCELLED" | "FAILED";

/**
 * Schedule a reminder job for a task
 * Cancels any existing pending reminders for the same task first
 */
export async function scheduleReminder(taskId: string, scheduledAt: Date): Promise<void> {
  // Cancel any existing pending reminders for this task
  await cancelPendingReminders(taskId);

  // Only schedule if the reminder time is in the future
  if (scheduledAt <= new Date()) {
    console.log(`[Reminder] Skipping past reminder time for task ${taskId}`);
    return;
  }

  await prisma.reminderJob.create({
    data: {
      taskId,
      scheduledAt,
      status: "PENDING",
    },
  });

  console.log(`[Reminder] Scheduled reminder for task ${taskId} at ${scheduledAt.toISOString()}`);
}

/**
 * Cancel all pending reminder jobs for a task
 */
export async function cancelPendingReminders(taskId: string): Promise<void> {
  await prisma.reminderJob.updateMany({
    where: {
      taskId,
      status: "PENDING",
    },
    data: {
      status: "CANCELLED",
    },
  });
}

/**
 * Sync reminder jobs when task reminder time changes or task is updated
 * Should be called after task update/creation
 */
export async function syncTaskReminder(taskId: string): Promise<void> {
  const task = await prisma.task.findFirst({
    where: { id: taskId, deletedAt: null },
    select: {
      id: true,
      status: true,
      reminderTime: true,
    },
  });

  if (!task) {
    await cancelPendingReminders(taskId);
    return;
  }

  // Cancel reminders if task is completed/archived or has no reminder time
  if (task.status === TaskStatus.COMPLETED || !task.reminderTime) {
    await cancelPendingReminders(taskId);
    return;
  }

  // Schedule new reminder if reminder time exists and is in the future
  await scheduleReminder(task.id, task.reminderTime);
}

/**
 * Get all pending reminders that are due (scheduled time has passed)
 */
export async function getDueReminders(): Promise<Array<{
  id: string;
  taskId: string;
  scheduledAt: Date;
  task: {
    title: string;
    description: string | null;
    priority: string;
    dueDate: Date | null;
  };
}>> {
  const now = new Date();

  const jobs = await prisma.reminderJob.findMany({
    where: {
      status: "PENDING",
      scheduledAt: {
        lte: now,
      },
    },
    include: {
      task: {
        select: {
          title: true,
          description: true,
          priority: true,
          dueDate: true,
        },
      },
    },
    orderBy: {
      scheduledAt: "asc",
    },
  });

  return jobs;
}

/**
 * Mark a reminder job as sent
 */
export async function markReminderSent(jobId: string): Promise<void> {
  await prisma.reminderJob.update({
    where: { id: jobId },
    data: {
      status: "SENT",
      sentAt: new Date(),
    },
  });
}

/**
 * Mark a reminder job as failed
 */
export async function markReminderFailed(jobId: string, errorMessage: string): Promise<void> {
  await prisma.reminderJob.update({
    where: { id: jobId },
    data: {
      status: "FAILED",
      errorMessage: errorMessage.slice(0, 500), // Limit error message length
    },
  });
}

/**
 * Build Discord message content for a reminder
 */
export function buildReminderMessage(task: {
  title: string;
  description: string | null;
  priority: string;
  dueDate: Date | null;
}): string {
  const priorityEmoji: Record<string, string> = {
    HIGH: "🔴",
    MEDIUM: "🟡",
    LOW: "🟢",
  };

  const priorityLabel = priorityEmoji[task.priority] || "⚪";
  let message = `${priorityLabel} **Task Reminder: ${task.title}**`;

  if (task.description) {
    message += `\n${task.description.slice(0, 200)}${task.description.length > 200 ? "..." : ""}`;
  }

  if (task.dueDate) {
    const dueStr = task.dueDate.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
    message += `\n📅 Due: ${dueStr}`;
  }

  return message;
}

/**
 * Send Discord reminder message
 * Uses the Discord bot token from environment
 */
export async function sendDiscordReminder(message: string): Promise<void> {
  const botToken = process.env.DISCORD_BOT_TOKEN;

  if (!botToken) {
    throw new Error("DISCORD_BOT_TOKEN not configured");
  }

  if (!DISCORD_CHANNEL_ID) {
    throw new Error("REMINDER_DISCORD_CHANNEL_ID not configured");
  }

  const response = await fetch(`https://discord.com/api/v10/channels/${DISCORD_CHANNEL_ID}/messages`, {
    method: "POST",
    headers: {
      "Authorization": `Bot ${botToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      content: message,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Discord API error: ${response.status} - ${error}`);
  }
}

/**
 * Process all due reminders and send Discord notifications
 * This is the main entry point called by the cron job
 */
export async function processDueReminders(): Promise<{
  processed: number;
  sent: number;
  failed: number;
  errors: string[];
}> {
  const dueReminders = await getDueReminders();
  const result = {
    processed: dueReminders.length,
    sent: 0,
    failed: 0,
    errors: [] as string[],
  };

  for (const job of dueReminders) {
    try {
      const message = buildReminderMessage(job.task);
      await sendDiscordReminder(message);
      await markReminderSent(job.id);
      result.sent++;
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : String(error);
      await markReminderFailed(job.id, errorMsg);
      result.failed++;
      result.errors.push(`Job ${job.id}: ${errorMsg}`);
    }
  }

  return result;
}
