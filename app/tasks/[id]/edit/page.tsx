import Link from "next/link";
import { notFound } from "next/navigation";
import { updateManualTask } from "@/app/actions";
import { taskPriorities, taskStatuses } from "@/lib/constants";
import { prisma } from "@/lib/prisma";

const priorityLabels: Record<string, string> = {
  LOW: "🟢 Low",
  MEDIUM: "🟡 Medium",
  HIGH: "🔴 High",
};

const statusLabels: Record<string, string> = {
  PENDING: "⏳ To Do",
  IN_PROGRESS: "▶️ In Progress",
  BLOCKED: "🚫 Blocked",
  COMPLETED: "✅ Done",
};

function dateInputValue(date: Date | null) {
  if (!date) return "";
  return date.toISOString().slice(0, 10);
}

function dateTimeInputValue(date: Date | null) {
  if (!date) return "";
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

export default async function EditTaskPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const task = await prisma.task.findFirst({ where: { id, deletedAt: null } });
  if (!task) notFound();

  return (
    <div className="max-w-4xl space-y-6 animate-fade-in">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--primary-light)]">Edit Task</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)]">Update task details</h1>
          <p className="mt-1 text-[var(--text-secondary)]">Change title, status, priority, due date, reminder, and notes.</p>
        </div>
        <Link href={`/tasks/${task.id}`} className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]">
          ← Back to task
        </Link>
      </div>

      <form action={updateManualTask} className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <input type="hidden" name="id" value={task.id} />

        <div className="border-b border-[var(--border)] bg-gradient-to-r from-[var(--primary)]/10 via-transparent to-cyan-500/10 p-6">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--primary)] text-lg shadow-lg shadow-[var(--primary)]/20">✏️</div>
            <div>
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">Task editor</h2>
              <p className="text-sm text-[var(--text-muted)]">Save will return you to the task detail page.</p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 p-6">
          <div>
            <label htmlFor="title" className="mb-2 block text-sm font-semibold text-[var(--text-secondary)]">Title <span className="text-[var(--priority-high)]">*</span></label>
            <input id="title" name="title" required defaultValue={task.title} className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--border-focus)]" />
          </div>

          <div>
            <label htmlFor="description" className="mb-2 block text-sm font-semibold text-[var(--text-secondary)]">Description</label>
            <textarea id="description" name="description" rows={5} defaultValue={task.description || ""} className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--border-focus)]" placeholder="Add details, context, or next steps..." />
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div>
              <label htmlFor="category" className="mb-2 block text-sm font-semibold text-[var(--text-secondary)]">Category</label>
              <input id="category" name="category" defaultValue={task.category} className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--border-focus)]" />
            </div>
            <div>
              <label htmlFor="priority" className="mb-2 block text-sm font-semibold text-[var(--text-secondary)]">Priority</label>
              <select id="priority" name="priority" defaultValue={task.priority} className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--border-focus)]">
                {taskPriorities.map((priority) => <option key={priority} value={priority}>{priorityLabels[priority]}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="status" className="mb-2 block text-sm font-semibold text-[var(--text-secondary)]">Status</label>
              <select id="status" name="status" defaultValue={task.status} className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--border-focus)]">
                {taskStatuses.map((status) => <option key={status} value={status}>{statusLabels[status]}</option>)}
              </select>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="dueDate" className="mb-2 block text-sm font-semibold text-[var(--text-secondary)]">Due date</label>
              <input id="dueDate" name="dueDate" type="date" defaultValue={dateInputValue(task.dueDate)} className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--border-focus)]" />
            </div>
            <div>
              <label htmlFor="reminderTime" className="mb-2 block text-sm font-semibold text-[var(--text-secondary)]">Reminder time</label>
              <input id="reminderTime" name="reminderTime" type="datetime-local" defaultValue={dateTimeInputValue(task.reminderTime)} className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--border-focus)]" />
            </div>
          </div>

          <div>
            <label htmlFor="reminderMode" className="mb-2 block text-sm font-semibold text-[var(--text-secondary)]">Reminder mode</label>
            <input id="reminderMode" name="reminderMode" defaultValue={task.reminderMode || ""} placeholder="e.g. notification, email, discord" className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--border-focus)]" />
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-[var(--border)] bg-[var(--background)]/50 p-6 sm:flex-row sm:justify-end">
          <Link href={`/tasks/${task.id}`} className="inline-flex justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]">Cancel</Link>
          <button className="inline-flex justify-center rounded-xl bg-[var(--primary)] px-5 py-3 font-semibold text-white shadow-lg shadow-[var(--primary)]/20 transition-all hover:bg-[var(--primary-dark)] active:scale-[0.98]">Save changes</button>
        </div>
      </form>
    </div>
  );
}
