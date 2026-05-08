import Link from "next/link";
import { getDashboard, listTasks } from "@/lib/tasks";
import { createNaturalTask } from "./actions";
import { TaskStatus } from "@/lib/constants";
import { format, isToday, isTomorrow, isPast, isThisWeek, parseISO } from "date-fns";

const statusColors: Record<TaskStatus, { text: string; bg: string; icon: string }> = {
  PENDING: { 
    text: "text-[var(--status-pending)]", 
    bg: "bg-[var(--status-pending-bg)]",
    icon: "⏳"
  },
  IN_PROGRESS: { 
    text: "text-[var(--status-inprogress)]", 
    bg: "bg-[var(--status-inprogress-bg)]",
    icon: "▶️"
  },
  BLOCKED: { 
    text: "text-[var(--status-blocked)]", 
    bg: "bg-[var(--status-blocked-bg)]",
    icon: "🚫"
  },
  COMPLETED: { 
    text: "text-[var(--status-completed)]", 
    bg: "bg-[var(--status-completed-bg)]",
    icon: "✅"
  },
};

const priorityStyles: Record<string, { text: string; bg: string; border: string }> = {
  HIGH: { 
    text: "text-[var(--priority-high)]", 
    bg: "bg-[var(--priority-high-bg)]",
    border: "border-[var(--priority-high-border)]"
  },
  MEDIUM: { 
    text: "text-[var(--priority-medium)]", 
    bg: "bg-[var(--priority-medium-bg)]",
    border: "border-[var(--priority-medium-border)]"
  },
  LOW: { 
    text: "text-[var(--priority-low)]", 
    bg: "bg-[var(--priority-low-bg)]",
    border: "border-[var(--priority-low-border)]"
  },
};

// Team agents for visual representation
const teamAgents = [
  { name: "Leo", role: "CTO", color: "from-violet-500 to-purple-600", textColor: "text-violet-400", icon: "L" },
  { name: "Reo", role: "Resource Manager", color: "from-cyan-500 to-blue-600", textColor: "text-cyan-400", icon: "R" },
  { name: "Nova", role: "Product", color: "from-amber-500 to-orange-600", textColor: "text-amber-400", icon: "N" },
  { name: "Atlas", role: "Architect", color: "from-emerald-500 to-teal-600", textColor: "text-emerald-400", icon: "A" },
  { name: "Forge", role: "Build Lead", color: "from-rose-500 to-pink-600", textColor: "text-rose-400", icon: "F" },
  { name: "Scout", role: "QA", color: "from-[var(--primary)] to-violet-500", textColor: "text-[var(--primary-light)]", icon: "S" },
];

function getDueStatus(dueDate: Date | string | null): { text: string; color: string; bg: string; label: string } {
  if (!dueDate) return { text: "text-[var(--text-muted)]", color: "text-[var(--text-muted)]", bg: "", label: "No due date" };
  const date = dueDate instanceof Date ? dueDate : parseISO(dueDate);

  if (isPast(date) && !isToday(date)) return { 
    text: "text-[var(--due-overdue)]", 
    color: "text-[var(--due-overdue)]",
    bg: "bg-[var(--due-overdue-bg)]", 
    label: "Overdue" 
  };
  if (isToday(date)) return { 
    text: "text-[var(--due-today)]", 
    color: "text-[var(--due-today)]",
    bg: "bg-[var(--due-today-bg)]", 
    label: "Today" 
  };
  if (isTomorrow(date)) return { 
    text: "text-[var(--due-soon)]", 
    color: "text-[var(--due-soon)]",
    bg: "bg-[var(--due-soon-bg)]", 
    label: "Tomorrow" 
  };
  if (isThisWeek(date)) return { 
    text: "text-[var(--due-soon)]", 
    color: "text-[var(--due-soon)]",
    bg: "bg-[var(--due-soon-bg)]", 
    label: format(date, "EEE") 
  };
  return { 
    text: "text-[var(--due-far)]", 
    color: "text-[var(--due-far)]",
    bg: "bg-[var(--due-far-bg)]", 
    label: format(date, "MMM d") 
  };
}

export default async function Home() {
  const dashboard = await getDashboard();
  const tasks = await listTasks({});
  
  // Group tasks - dueDate is already a Date object from Prisma
  const todayTasks = tasks.filter(t => t.dueDate && isToday(t.dueDate) && t.status !== TaskStatus.COMPLETED);
  const overdueTasks = tasks.filter(t => t.dueDate && isPast(t.dueDate) && !isToday(t.dueDate) && t.status !== TaskStatus.COMPLETED);
  const upcomingTasks = tasks.filter(t => 
    t.dueDate && 
    !isPast(t.dueDate) && 
    !isToday(t.dueDate) && 
    isThisWeek(t.dueDate) && 
    t.status !== TaskStatus.COMPLETED
  ).slice(0, 5);
  const highPriorityTasks = tasks.filter(t => t.priority === "HIGH" && t.status !== TaskStatus.COMPLETED).slice(0, 5);
  
  // Calculate stats
  const completionRate = dashboard.total > 0 ? Math.round((dashboard.total - dashboard.pending) / dashboard.total * 100) : 0;
  
  return (
    <div className="space-y-8 max-w-6xl animate-fade-in">
      {/* Hero Section with Quick Add */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--primary)]/10 via-violet-600/5 to-[var(--background)] p-8 border border-[var(--border)]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[var(--primary)]/10 via-transparent to-transparent"></div>
        
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] text-xs font-medium text-[var(--text-secondary)]">
              <span className="w-2 h-2 rounded-full bg-[var(--stat-positive)] animate-pulse"></span>
              Team TaskClaw
            </span>
            <span className="text-[var(--text-muted)]">·</span>
            <span className="text-[var(--text-muted)]">{dashboard.total} total tasks</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">
            <span className="bg-gradient-to-r from-white via-[var(--primary-light)] to-violet-300 bg-clip-text text-transparent">
              AI-Powered Task Management
            </span>
          </h1>
          
          <p className="max-w-xl text-[var(--text-secondary)] text-lg leading-relaxed mb-6">
            Your software team companion. Create tasks with natural language,
            track progress, and stay on top of priorities.
          </p>

          <form action={createNaturalTask} className="flex flex-col sm:flex-row gap-3 max-w-2xl">
            <div className="flex-1 relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <input 
                name="text" 
                placeholder="e.g., Review PR from Atlas by Friday 5pm" 
                className="w-full rounded-xl bg-[var(--surface)] border border-[var(--border)] pl-12 pr-4 py-3.5 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-focus)] focus:outline-none transition-colors"
                autoComplete="off"
              />
            </div>
            <button className="rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] px-6 py-3.5 font-semibold text-white transition-all shadow-lg shadow-[var(--primary)]/20 hover:shadow-[var(--primary)]/30 active:scale-[0.98]">
              Quick Add
            </button>
          </form>
        </div>
      </section>

      {/* Enhanced Stats Row */}
      <section className="grid gap-4 md:grid-cols-5 sm:grid-cols-2">
        {[
          { 
            label: "Completion Rate", 
            value: `${completionRate}%`, 
            color: completionRate >= 70 ? "text-[var(--stat-positive)]" : completionRate >= 40 ? "text-[var(--due-soon)]" : "text-[var(--stat-negative)]",
            icon: "📊",
            subtext: `${dashboard.total - dashboard.pending} / ${dashboard.total}`
          },
          { 
            label: "Pending", 
            value: dashboard.pending, 
            color: "text-[var(--due-soon)]",
            icon: "⏳",
            subtext: "needs attention"
          },
          { 
            label: "Due Today", 
            value: dashboard.dueToday, 
            color: "text-[var(--due-today)]",
            icon: "📅",
            subtext: todayTasks.length > 0 ? `${todayTasks.length} tasks` : "all clear"
          },
          { 
            label: "Overdue", 
            value: dashboard.overdue, 
            color: "text-[var(--due-overdue)]",
            icon: "⚠️",
            subtext: overdueTasks.length > 0 ? "urgent" : "on track"
          },
          { 
            label: "High Priority", 
            value: dashboard.highPriority, 
            color: "text-[var(--priority-high)]",
            icon: "🔥",
            subtext: "critical tasks"
          },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-5 card-hover">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">{stat.label}</p>
              <span className="text-lg">{stat.icon}</span>
            </div>
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-[var(--text-muted)] mt-1">{stat.subtext}</p>
          </div>
        ))}
      </section>

      {/* Productivity Insights */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg">💡</span>
            <h3 className="font-semibold text-[var(--text-primary)]">Productivity Insights</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-[var(--background)] border border-[var(--border-subtle)]">
              <span className="text-sm text-[var(--text-secondary)]">Completion Velocity</span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-[var(--surface-hover)] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[var(--primary)] to-violet-400 rounded-full"
                    style={{ width: `${Math.min(completionRate * 1.2, 100)}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-[var(--text-primary)]">{completionRate}%</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-[var(--background)] border border-[var(--border-subtle)]">
              <span className="text-sm text-[var(--text-secondary)]">Focus Score</span>
              <span className="text-sm font-medium text-[var(--stat-positive)]">{dashboard.highPriority > 0 ? "Needs Focus" : "On Track"}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-[var(--background)] border border-[var(--border-subtle)]">
              <span className="text-sm text-[var(--text-secondary)]">Urgency Distribution</span>
              <div className="flex gap-1">
                <span className="text-xs px-2 py-1 rounded bg-[var(--priority-high-bg)] text-[var(--priority-high)]">{dashboard.highPriority} High</span>
                <span className="text-xs px-2 py-1 rounded bg-[var(--due-today-bg)] text-[var(--due-today)]">{dashboard.dueToday} Today</span>
                <span className="text-xs px-2 py-1 rounded bg-[var(--due-overdue-bg)] text-[var(--due-overdue)]">{dashboard.overdue} Overdue</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg">👥</span>
            <h3 className="font-semibold text-[var(--text-primary)]">Team Status</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {teamAgents.map((agent) => (
              <div 
                key={agent.name} 
                className="text-center p-3 rounded-lg bg-[var(--background)] border border-[var(--border-subtle)] hover:border-[var(--border)] transition-colors"
              >
                <div className={`w-8 h-8 mx-auto mb-2 rounded-lg bg-gradient-to-br ${agent.color} flex items-center justify-center text-white font-bold text-xs shadow-lg`}>
                  {agent.icon}
                </div>
                <p className="font-medium text-[var(--text-primary)] text-sm">{agent.name}</p>
                <p className={`text-xs ${agent.textColor}`}>{agent.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grouped Tasks Sections */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Due Today Section */}
        <section className="space-y-4">
          <div className="section-header">
            <span className="text-xl">📅</span>
            <div className="flex-1">
              <span className="section-title">Due Today</span>
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-[var(--due-today-bg)] text-[var(--due-today)]">{todayTasks.length}</span>
            </div>
            <Link href="/tasks?due=today" className="text-sm text-[var(--primary-light)] hover:text-[var(--primary)] transition-colors">
              View all
            </Link>
          </div>
          <div className="space-y-2">
            {todayTasks.length > 0 ? todayTasks.slice(0, 4).map((task) => (
              <Link 
                key={task.id}
                href={`/tasks/${task.id}`}
                className="block p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-focus)] hover:bg-[var(--surface-elevated)] transition-all card-hover"
              >
                <div className="flex items-start gap-3">
                  <span className={`mt-0.5 ${statusColors[task.status as TaskStatus].text}`}>
                    {statusColors[task.status as TaskStatus].icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[var(--text-primary)] truncate">{task.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-[var(--text-muted)]">{task.category}</span>
                      <span className={`text-xs px-2 py-0.5 rounded border ${priorityStyles[task.priority]?.border || "border-[var(--border)]"} ${priorityStyles[task.priority]?.text || "text-[var(--text-muted)]"}`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            )) : (
              <div className="p-6 text-center rounded-xl bg-[var(--surface)] border border-[var(--border)] border-dashed">
                <p className="text-[var(--text-muted)]">No tasks due today 🎉</p>
              </div>
            )}
          </div>
        </section>

        {/* High Priority Section */}
        <section className="space-y-4">
          <div className="section-header">
            <span className="text-xl">🔥</span>
            <div className="flex-1">
              <span className="section-title">High Priority</span>
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-[var(--priority-high-bg)] text-[var(--priority-high)]">{dashboard.highPriority}</span>
            </div>
            <Link href="/tasks?priority=HIGH" className="text-sm text-[var(--primary-light)] hover:text-[var(--primary)] transition-colors">
              View all
            </Link>
          </div>
          <div className="space-y-2">
            {highPriorityTasks.length > 0 ? highPriorityTasks.map((task) => (
              <Link 
                key={task.id}
                href={`/tasks/${task.id}`}
                className="block p-4 rounded-xl bg-[var(--surface)] border border-[var(--priority-high-border)] hover:border-[var(--priority-high)] hover:bg-[var(--priority-high-bg)] transition-all card-hover"
              >
                <div className="flex items-start gap-3">
                  <span className="text-[var(--priority-high)] mt-0.5">🔴</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[var(--text-primary)] truncate">{task.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-xs px-2 py-0.5 rounded ${getDueStatus(task.dueDate).bg} ${getDueStatus(task.dueDate).text}`}>
                        {getDueStatus(task.dueDate).label}
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">{task.category}</span>
                    </div>
                  </div>
                </div>
              </Link>
            )) : (
              <div className="p-6 text-center rounded-xl bg-[var(--surface)] border border-[var(--border)] border-dashed">
                <p className="text-[var(--text-muted)]">No high priority tasks ✨</p>
              </div>
            )}
          </div>
        </section>

        {/* Upcoming Section */}
        <section className="space-y-4">
          <div className="section-header">
            <span className="text-xl">🚀</span>
            <div className="flex-1">
              <span className="section-title">Upcoming This Week</span>
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-[var(--due-soon-bg)] text-[var(--due-soon)]">{upcomingTasks.length}</span>
            </div>
            <Link href="/tasks" className="text-sm text-[var(--primary-light)] hover:text-[var(--primary)] transition-colors">
              View all
            </Link>
          </div>
          <div className="space-y-2">
            {upcomingTasks.length > 0 ? upcomingTasks.map((task) => (
              <Link 
                key={task.id}
                href={`/tasks/${task.id}`}
                className="block p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-focus)] hover:bg-[var(--surface-elevated)] transition-all card-hover"
              >
                <div className="flex items-start gap-3">
                  <span className={`mt-0.5 ${statusColors[task.status as TaskStatus].text}`}>
                    {statusColors[task.status as TaskStatus].icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[var(--text-primary)] truncate">{task.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-xs px-2 py-0.5 rounded ${getDueStatus(task.dueDate).bg} ${getDueStatus(task.dueDate).text}`}>
                        {getDueStatus(task.dueDate).label}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded border ${priorityStyles[task.priority]?.border || "border-[var(--border)]"} ${priorityStyles[task.priority]?.text || "text-[var(--text-muted)]"}`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            )) : (
              <div className="p-6 text-center rounded-xl bg-[var(--surface)] border border-[var(--border)] border-dashed">
                <p className="text-[var(--text-muted)]">No upcoming tasks</p>
              </div>
            )}
          </div>
        </section>

        {/* Overdue Section */}
        <section className="space-y-4">
          <div className="section-header">
            <span className="text-xl">⚠️</span>
            <div className="flex-1">
              <span className="section-title">Overdue</span>
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-[var(--due-overdue-bg)] text-[var(--due-overdue)]">{dashboard.overdue}</span>
            </div>
            <Link href="/tasks?due=overdue" className="text-sm text-[var(--primary-light)] hover:text-[var(--primary)] transition-colors">
              View all
            </Link>
          </div>
          <div className="space-y-2">
            {overdueTasks.length > 0 ? overdueTasks.slice(0, 4).map((task) => (
              <Link 
                key={task.id}
                href={`/tasks/${task.id}`}
                className="block p-4 rounded-xl bg-[var(--surface)] border border-[var(--due-overdue)]/30 hover:border-[var(--due-overdue)] hover:bg-[var(--due-overdue-bg)] transition-all card-hover"
              >
                <div className="flex items-start gap-3">
                  <span className="text-[var(--due-overdue)] mt-0.5">⚠️</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[var(--text-primary)] truncate">{task.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs px-2 py-0.5 rounded bg-[var(--due-overdue-bg)] text-[var(--due-overdue)]">
                        {task.dueDate ? format(task.dueDate, "MMM d") : "No date"}
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">{task.category}</span>
                    </div>
                  </div>
                </div>
              </Link>
            )) : (
              <div className="p-6 text-center rounded-xl bg-[var(--surface)] border border-[var(--border)] border-dashed">
                <p className="text-[var(--text-muted)]">No overdue tasks! 🎉</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
