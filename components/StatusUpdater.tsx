"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { taskStatuses, TaskStatus } from "@/lib/constants";

const statusLabels: Record<TaskStatus, string> = {
  PENDING: "To Do",
  IN_PROGRESS: "In Progress",
  BLOCKED: "Blocked",
  COMPLETED: "Done",
};

export function StatusUpdater({ taskId, initialStatus }: { taskId: string; initialStatus: string }) {
  const router = useRouter();
  const [status, setStatus] = useState(initialStatus);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  async function updateStatus() {
    setMessage(null);
    const response = await fetch(`/api/tasks/${taskId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      setMessage(body.error || "Update failed");
      return;
    }

    setMessage("Updated");
    startTransition(() => router.refresh());
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative">
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="appearance-none w-full min-w-[160px] rounded-xl bg-[var(--background)] border border-[var(--border)] px-4 py-2.5 pr-10 text-[var(--text-primary)] focus:border-[var(--border-focus)] focus:outline-none transition-colors"
        >
          {taskStatuses.map((taskStatus) => (
            <option key={taskStatus} value={taskStatus}>
              {statusLabels[taskStatus as TaskStatus]}
            </option>
          ))}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg className="w-4 h-4 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      
      <button
        type="button"
        onClick={updateStatus}
        disabled={isPending}
        className="rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] disabled:opacity-50 px-5 py-2.5 font-semibold text-white transition-all shadow-lg shadow-[var(--primary)]/20 hover:shadow-[var(--primary)]/30 active:scale-[0.98]"
      >
        {isPending ? (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Updating</span>
          </div>
        ) : (
          "Update Status"
        )}
      </button>
      
      {message && (
        <span className={`text-sm font-medium ${
          message === "Updated" ? "text-[var(--stat-positive)]" : "text-[var(--stat-negative)]"
        }`}>
          {message === "Updated" ? "✓ Status updated" : message}
        </span>
      )}
    </div>
  );
}
