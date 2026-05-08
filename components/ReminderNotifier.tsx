"use client";

/**
 * Browser polling was intentionally removed.
 * TaskClaw reminders are delivered by one-shot OpenClaw cron jobs, so no browser
 * timer or LLM call runs every few seconds/minutes. The LLM wakes only when a
 * scheduled reminder cron fires.
 */
export function ReminderNotifier() {
  return null;
}
