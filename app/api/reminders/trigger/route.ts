import { NextRequest, NextResponse } from "next/server";
import { processDueReminders } from "@/lib/reminders";

/**
 * POST /api/reminders/trigger
 * Called by OpenClaw cron to process due reminders
 * Requires secret token for authentication
 */
export async function POST(request: NextRequest) {
  try {
    // Verify cron secret token
    const authHeader = request.headers.get("Authorization");
    const expectedToken = process.env.REMINDER_CRON_SECRET;

    if (!expectedToken) {
      return NextResponse.json(
        { error: "REMINDER_CRON_SECRET not configured" },
        { status: 500 }
      );
    }

    if (authHeader !== `Bearer ${expectedToken}`) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Process due reminders
    const result = await processDueReminders();

    console.log(`[Cron] Processed ${result.processed} reminders: ${result.sent} sent, ${result.failed} failed`);

    if (result.failed > 0) {
      console.error("[Cron] Errors:", result.errors);
    }

    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to process reminders";
    console.error("[Cron] Error processing reminders:", message);
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
