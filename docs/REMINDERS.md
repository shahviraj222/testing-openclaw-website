# TaskClaw OpenClaw Cron Reminders

## Overview

TaskClaw schedules one-shot OpenClaw cron jobs for task reminders. When a task has a future `reminderTime`, TaskClaw asks OpenClaw to run an isolated agent at that exact time and announce the reminder to the configured Discord channel.

This means reminders can fire even when the TaskClaw web UI is not open, as long as the OpenClaw gateway/cron runner is available.

## How It Works

1. Creating a task with a future `reminderTime` calls `openclaw cron add --at ...`.
2. The returned cron job id is stored on `Task.reminderJobId`.
3. Updating reminder-relevant task fields removes the previous cron job and schedules a replacement so the delivered message stays current.
4. Completing or deleting a task removes the pending cron job and clears `reminderJobId`.
5. Restoring a task with a future reminder schedules a new cron job.

## Configuration

Optional environment variables:

```bash
# OpenClaw CLI binary/path. Defaults to "openclaw".
TASKCLAW_OPENCLAW_CLI="openclaw"

# Delivery channel kind. Defaults to Discord.
TASKCLAW_REMINDER_CHANNEL_KIND="discord"

# Delivery destination. Required for server-side reminder delivery.
# Example format: channel:YOUR_DISCORD_CHANNEL_ID
TASKCLAW_REMINDER_CHANNEL="channel:YOUR_DISCORD_CHANNEL_ID"
```

## Notes

- Past reminder times are ignored.
- Completed tasks are not scheduled.
- Cron cleanup is best-effort and logs a warning if OpenClaw removal fails.
- Browser notifications remain as a local, best-effort UI feature and are separate from server-side OpenClaw reminders.

## Legacy Files

`lib/reminders.ts` and `app/api/reminders/trigger/route.ts` are a previous polling/Discord-token approach and are not part of the selected Option 1 direct OpenClaw cron flow.
