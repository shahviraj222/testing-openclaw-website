import { notFound } from "next/navigation";
import Link from "next/link";
import { deleteTask } from "@/app/actions";
import { prisma } from "@/lib/prisma";
import { StatusUpdater } from "@/components/StatusUpdater";
import { TaskStatus } from "@/lib/constants";
import { format, isToday, isTomorrow, isPast } from "date-fns";

const statusLabels: Record<TaskStatus, string> = {
  PENDING: "Pending",
  IN_PROGRESS: "In Progress",
  BLOCKED: "Blocked",
  COMPLETED: "Completed",
};

const statusColors: Record<TaskStatus, { text: string; bg: string; border: string; icon: string }> = {
  PENDING: {
    text: "text-[var(--status-pending)]",
    bg: "bg-[var(--status-pending-bg)]",
    border: "border-[var(--status-pending)]/20",
    icon: "⏳"
  },
  IN_PROGRESS: {
    text: "text-[var(--status-inprogress)]",
    bg: "bg-[var(--status-inprogress-bg)]",
    border: "border-[var(--status-inprogress)]/20",
    icon: "▶️"
  },
  BLOCKED: {
    text: "text-[var(--status-blocked)]",
    bg: "bg-[var(--status-blocked-bg)]",
    border: "border-[var(--status-blocked)]/20",
    icon: "🚫"
  },
  COMPLETED: {
    text: "text-[var(--status-completed)]",
    bg: "bg-[var(--status-completed-bg)]",
    border: "border-[var(--status-completed)]/20",
    icon: "✅"
  },
};

const priorityStyles: Record<string, { text: string; bg: string; border: string; label: string }> = {
  HIGH: {
    text: "text-[var(--priority-high)]",
    bg: "bg-[var(--priority-high-bg)]",
    border: "border-[var(--priority-high-border)]",
    label: "High Priority"
  },
  MEDIUM: {
    text: "text-[var(--priority-medium)]",
    bg: "bg-[var(--priority-medium-bg)]",
    border: "border-[var(--priority-medium-border)]",
    label: "Medium Priority"
  },
  LOW: {
    text: "text-[var(--priority-low)]",
    bg: "bg-[var(--priority-low-bg)]",
    border: "border-[var(--priority-low-border)]",
    label: "Low Priority"
  },
};

function getDueStatus(dueDate: Date | null): { text: string; bg: string; label: string; urgent: boolean } {
  if (!dueDate) return { text: "text-[var(--text-muted)]", bg: "", label: "No due date", urgent: false };
  if (isPast(dueDate) && !isToday(dueDate)) return {
    text: "text-[var(--due-overdue)]",
    bg: "bg-[var(--due-overdue-bg)]",
    label: "Overdue",
    urgent: true
  };
  if (isToday(dueDate)) return {
    text: "text-[var(--due-today)]",
    bg: "bg-[var(--due-today-bg)]",
    label: "Due Today",
    urgent: true
  };
  if (isTomorrow(dueDate)) return {
    text: "text-[var(--due-soon)]",
    bg: "bg-[var(--due-soon-bg)]",
    label: "Due Tomorrow",
    urgent: false
  };
  return {
    text: "text-[var(--due-far)]",
    bg: "bg-[var(--due-far-bg)]",
    label: format(dueDate, "MMMM d, yyyy"),
    urgent: false
  };
}

export default async function TaskDetail({ params }: { params: Promise<{id:string}> }){
  const {id} = await params;
  const task = await prisma.task.findFirst({where:{id, deletedAt: null}});
  if(!task) notFound();

  const statusConfig = statusColors[task.status as TaskStatus];
  const priorityConfig = priorityStyles[task.priority];
  const dueStatus = getDueStatus(task.dueDate);

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Back link */}
      <Link href="/tasks" className="inline-flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors text-sm font-medium">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Tasks
      </Link>

      {/* Main Card */}
      <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-[var(--border)]">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {/* Status Badge */}
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium ${statusConfig.bg} ${statusConfig.text} border ${statusConfig.border}`}>
              <span>{statusConfig.icon}</span>
              {statusLabels[task.status as TaskStatus]}
            </span>
            
            {/* Priority Badge */}
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium ${priorityConfig?.bg || "bg-[var(--surface-hover)]"} ${priorityConfig?.text || "text-[var(--text-muted)]"} border ${priorityConfig?.border || "border-[var(--border)]"}`}>
              <span className={`w-2 h-2 rounded-full ${priorityConfig?.text?.replace("text-", "bg-") || "bg-[var(--text-muted)]"}`} />
              {priorityConfig?.label || task.priority}
            </span>
            
            {/* Category Badge */}
            <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium bg-[var(--background)] text-[var(--text-secondary)] border border-[var(--border)]">
              {task.category}
            </span>
            
            {/* Due Date Badge */}
            {task.dueDate && (
              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium ${dueStatus.bg} ${dueStatus.text} border ${dueStatus.urgent ? "border-current" : "border-[var(--border)]"}`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {dueStatus.label}
                {dueStatus.urgent && (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                )}
              </span>
            )}
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-tight">{task.title}</h1>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Description */}
          <div>
            <h2 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
              </svg>
              Description
            </h2>
            <div className="p-4 rounded-xl bg-[var(--background)] border border-[var(--border-subtle)]">
              {task.description ? (
                <p className="text-[var(--text-secondary)] leading-relaxed whitespace-pre-wrap">{task.description}</p>
              ) : (
                <p className="text-[var(--text-muted)] italic">No description provided</p>
              )}
            </div>
          </div>

          {/* Info Grid */}
          <div>
            <h2 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Details
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="p-4 rounded-xl bg-[var(--background)] border border-[var(--border-subtle)]">
                <div className="flex items-center gap-2 text-[var(--text-muted)] mb-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-xs uppercase tracking-wider font-medium">Due Date</span>
                </div>
                <p className="text-[var(--text-primary)] font-medium">
                  {task.dueDate 
                    ? task.dueDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
                    : "Not set"
                  }
                </p>
              </div>
              
              <div className="p-4 rounded-xl bg-[var(--background)] border border-[var(--border-subtle)]">
                <div className="flex items-center gap-2 text-[var(--text-muted)] mb-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-xs uppercase tracking-wider font-medium">Reminder</span>
                </div>
                <p className="text-[var(--text-primary)] font-medium">
                  {task.reminderTime 
                    ? task.reminderTime.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
                    : "Not set"
                  }
                </p>
              </div>
              
              <div className="p-4 rounded-xl bg-[var(--background)] border border-[var(--border-subtle)]">
                <div className="flex items-center gap-2 text-[var(--text-muted)] mb-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-xs uppercase tracking-wider font-medium">Created</span>
                </div>
                <p className="text-[var(--text-primary)] font-medium">
                  {task.createdAt.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
              
              <div className="p-4 rounded-xl bg-[var(--background)] border border-[var(--border-subtle)]">
                <div className="flex items-center gap-2 text-[var(--text-muted)] mb-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  <span className="text-xs uppercase tracking-wider font-medium">Last Updated</span>
                </div>
                <p className="text-[var(--text-primary)] font-medium">
                  {task.updatedAt.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
          </div>

          {/* Source Text */}
          {task.sourceText && (
            <div className="p-4 rounded-xl bg-gradient-to-br from-[var(--primary)]/5 to-[var(--surface)] border border-[var(--primary)]/20">
              <h2 className="text-xs font-semibold text-[var(--primary-light)] uppercase tracking-wider mb-2 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                Source
              </h2>
              <p className="text-[var(--text-secondary)] italic">&ldquo;{task.sourceText}&rdquo;</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-[var(--border)]">
            <StatusUpdater taskId={task.id} initialStatus={task.status} />
            
            <Link
              href={`/tasks/${task.id}/edit`}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--surface-elevated)] hover:bg-[var(--surface-hover)] px-5 py-2.5 font-semibold text-[var(--text-primary)] transition-colors border border-[var(--border)]"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.43-9.93l-6.36 6.36a2 2 0 00-.55 1.16l-.42 3.07a1 1 0 001.14 1.14l3.07-.42a2 2 0 001.16-.55l6.36-6.36a2 2 0 000-2.83l-1.17-1.17a2 2 0 00-2.83 0z" />
              </svg>
              Edit
            </Link>
            
            <form action={deleteTask}>
              <input type="hidden" name="id" value={task.id}/>
              <button className="inline-flex items-center gap-2 rounded-xl bg-[var(--stat-negative)]/10 hover:bg-[var(--stat-negative)]/20 px-5 py-2.5 font-semibold text-[var(--stat-negative)] transition-colors border border-[var(--stat-negative)]/20">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Archive
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
