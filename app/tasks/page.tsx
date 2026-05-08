"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { taskStatuses, TaskStatus } from "@/lib/constants";
import { format, isToday, isTomorrow, isPast, parseISO, isThisWeek } from "date-fns";

type Task = {
  id: string;
  title: string;
  description: string | null;
  category: string;
  priority: string;
  status: string;
  dueDate: string | null;
  createdAt: string;
};

type ViewMode = "list" | "board";
type Filters = {
  status: string;
  priority: string;
  q: string;
  due: string;
};

const initialFilters: Filters = { status: "", priority: "", q: "", due: "" };

const statusLabels: Record<TaskStatus, string> = {
  PENDING: "To Do",
  IN_PROGRESS: "In Progress",
  BLOCKED: "Blocked",
  COMPLETED: "Done",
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

const priorityStyles: Record<string, { text: string; bg: string; border: string; dot: string }> = {
  HIGH: {
    text: "text-[var(--priority-high)]",
    bg: "bg-[var(--priority-high-bg)]",
    border: "border-[var(--priority-high-border)]",
    dot: "bg-[var(--priority-high)]"
  },
  MEDIUM: {
    text: "text-[var(--priority-medium)]",
    bg: "bg-[var(--priority-medium-bg)]",
    border: "border-[var(--priority-medium-border)]",
    dot: "bg-[var(--priority-medium)]"
  },
  LOW: {
    text: "text-[var(--priority-low)]",
    bg: "bg-[var(--priority-low-bg)]",
    border: "border-[var(--priority-low-border)]",
    dot: "bg-[var(--priority-low)]"
  },
};

function getDueStatus(dueDate: string | null): { text: string; bg: string; label: string; urgent: boolean } {
  if (!dueDate) return { text: "text-[var(--text-muted)]", bg: "", label: "No due", urgent: false };
  const date = parseISO(dueDate);
  if (isPast(date) && !isToday(date)) return {
    text: "text-[var(--due-overdue)]",
    bg: "bg-[var(--due-overdue-bg)]",
    label: format(date, "MMM d"),
    urgent: true
  };
  if (isToday(date)) return {
    text: "text-[var(--due-today)]",
    bg: "bg-[var(--due-today-bg)]",
    label: "Today",
    urgent: true
  };
  if (isTomorrow(date)) return {
    text: "text-[var(--due-soon)]",
    bg: "bg-[var(--due-soon-bg)]",
    label: "Tomorrow",
    urgent: false
  };
  if (isThisWeek(date)) return {
    text: "text-[var(--due-soon)]",
    bg: "bg-[var(--due-soon-bg)]",
    label: format(date, "EEE"),
    urgent: false
  };
  return {
    text: "text-[var(--due-far)]",
    bg: "bg-[var(--due-far-bg)]",
    label: format(date, "MMM d"),
    urgent: false
  };
}

// Quick filter definitions
const quickFilters = [
  { id: "today", label: "Due Today", icon: "📅", color: "text-[var(--due-today)]", bg: "bg-[var(--due-today-bg)]" },
  { id: "high", label: "High Priority", icon: "🔥", color: "text-[var(--priority-high)]", bg: "bg-[var(--priority-high-bg)]" },
  { id: "overdue", label: "Overdue", icon: "⚠️", color: "text-[var(--due-overdue)]", bg: "bg-[var(--due-overdue-bg)]" },
  { id: "week", label: "This Week", icon: "📆", color: "text-[var(--due-soon)]", bg: "bg-[var(--due-soon-bg)]" },
  { id: "blocked", label: "Blocked", icon: "🚫", color: "text-[var(--status-blocked)]", bg: "bg-[var(--status-blocked-bg)]" },
  { id: "inprogress", label: "In Progress", icon: "▶️", color: "text-[var(--status-inprogress)]", bg: "bg-[var(--status-inprogress-bg)]" },
];

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [draftStatuses, setDraftStatuses] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [message, setMessage] = useState<Record<string, string>>({});
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [isFiltering, setIsFiltering] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("list");

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    if (filters.status) params.append("status", filters.status);
    if (filters.priority) params.append("priority", filters.priority);
    if (filters.q) params.append("q", filters.q);
    if (filters.due) params.append("due", filters.due);
    return params.toString();
  }, [filters]);

  useEffect(() => {
    const controller = new AbortController();
    const delay = setTimeout(async () => {
      try {
        const res = await fetch(`/api/tasks${queryString ? `?${queryString}` : ""}`, { signal: controller.signal });
        if (!res.ok) throw new Error("Failed to fetch tasks");
        const data = (await res.json()) as Task[];
        setTasks(data);
        setDraftStatuses(Object.fromEntries(data.map((task) => [task.id, task.status])));
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        console.error("Failed to fetch tasks:", error);
      } finally {
        setIsLoading(false);
        setIsFiltering(false);
      }
    }, isLoading ? 0 : 250);

    return () => {
      clearTimeout(delay);
      controller.abort();
    };
  }, [queryString, isLoading]);

  const updateFilter = (key: keyof Filters, value: string) => {
    setIsFiltering(true);
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const applyQuickFilter = (filterId: string) => {
    setIsFiltering(true);
    const newFilters = { ...initialFilters };
    switch (filterId) {
      case "today":
        newFilters.due = "today";
        break;
      case "high":
        newFilters.priority = "HIGH";
        break;
      case "overdue":
        newFilters.due = "overdue";
        break;
      case "week":
        newFilters.due = "week";
        break;
      case "blocked":
        newFilters.status = "BLOCKED";
        break;
      case "inprogress":
        newFilters.status = "IN_PROGRESS";
        break;
    }
    setFilters(newFilters);
  };

  const isFilterActive = (filterId: string): boolean => {
    switch (filterId) {
      case "today": return filters.due === "today";
      case "high": return filters.priority === "HIGH";
      case "overdue": return filters.due === "overdue";
      case "week": return filters.due === "week";
      case "blocked": return filters.status === "BLOCKED";
      case "inprogress": return filters.status === "IN_PROGRESS";
      default: return false;
    }
  };

  const clearFilters = () => {
    setIsFiltering(true);
    setFilters(initialFilters);
  };

  const hasActiveFilters = filters.status || filters.priority || filters.q || filters.due;

  const handleStatusUpdate = async (taskId: string) => {
    const newStatus = draftStatuses[taskId];
    const currentStatus = tasks.find((task) => task.id === taskId)?.status;
    if (!newStatus) return;
    if (newStatus === currentStatus) {
      setMessage((current) => ({ ...current, [taskId]: "Already up to date" }));
      return;
    }

    setUpdating(taskId);
    setMessage((current) => ({ ...current, [taskId]: "" }));
    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Failed to update task");
      }

      setTasks((current) => current.map((task) => (task.id === taskId ? { ...task, status: newStatus } : task)));
      setMessage((current) => ({ ...current, [taskId]: "Updated" }));
    } catch (error) {
      const text = error instanceof Error ? error.message : "Failed to update task";
      setMessage((current) => ({ ...current, [taskId]: text }));
    } finally {
      setUpdating(null);
    }
  };

  // Group tasks for Kanban view
  const kanbanGroups = useMemo(() => {
    return taskStatuses.reduce((acc, status) => {
      acc[status] = tasks.filter(t => t.status === status);
      return acc;
    }, {} as Record<TaskStatus, Task[]>);
  }, [tasks]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex items-center gap-3 text-[var(--text-muted)]">
          <div className="w-5 h-5 border-2 border-[var(--primary)]/30 border-t-[var(--primary)] rounded-full animate-spin" />
          <span>Loading tasks...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight">Tasks</h1>
          <p className="text-[var(--text-muted)] mt-1">{tasks.length} tasks · Manage your work efficiently</p>
        </div>
        <Link
          href="/tasks/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] px-5 py-2.5 font-semibold text-white transition-all shadow-lg shadow-[var(--primary)]/20 hover:shadow-[var(--primary)]/30 active:scale-[0.98]"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Add Task</span>
        </Link>
      </div>

      {/* Quick Filters */}
      <div className="flex flex-wrap gap-2">
        {quickFilters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => applyQuickFilter(filter.id)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              isFilterActive(filter.id)
                ? `${filter.bg} ${filter.color} ring-1 ring-inset ring-current`
                : "bg-[var(--surface)] text-[var(--text-secondary)] border border-[var(--border)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text-primary)]"
            }`}
          >
            <span>{filter.icon}</span>
            {filter.label}
          </button>
        ))}
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors"
          >
            <span>✕</span>
            Clear filters
          </button>
        )}
      </div>

      {/* Search & Advanced Filters */}
      <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-4">
        <div className="grid gap-3 md:grid-cols-4">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              value={filters.q}
              onChange={(e) => updateFilter("q", e.target.value)}
              placeholder="Search tasks..."
              className="w-full rounded-lg bg-[var(--background)] border border-[var(--border)] pl-10 pr-4 py-2.5 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-focus)] focus:outline-none transition-colors"
            />
          </div>
          <select
            value={filters.status}
            onChange={(e) => updateFilter("status", e.target.value)}
            className="rounded-lg bg-[var(--background)] border border-[var(--border)] px-4 py-2.5 text-[var(--text-primary)] focus:border-[var(--border-focus)] focus:outline-none transition-colors"
          >
            <option value="">All Status</option>
            {taskStatuses.map((status) => (
              <option key={status} value={status}>
                {statusColors[status].icon} {statusLabels[status]}
              </option>
            ))}
          </select>
          <select
            value={filters.priority}
            onChange={(e) => updateFilter("priority", e.target.value)}
            className="rounded-lg bg-[var(--background)] border border-[var(--border)] px-4 py-2.5 text-[var(--text-primary)] focus:border-[var(--border-focus)] focus:outline-none transition-colors"
          >
            <option value="">All Priority</option>
            <option value="HIGH">🔴 High</option>
            <option value="MEDIUM">🟡 Medium</option>
            <option value="LOW">🟢 Low</option>
          </select>
          <select
            value={filters.due}
            onChange={(e) => updateFilter("due", e.target.value)}
            className="rounded-lg bg-[var(--background)] border border-[var(--border)] px-4 py-2.5 text-[var(--text-primary)] focus:border-[var(--border-focus)] focus:outline-none transition-colors"
          >
            <option value="">Any Due Date</option>
            <option value="today">📅 Due Today</option>
            <option value="week">📆 This Week</option>
            <option value="overdue">⚠️ Overdue</option>
            <option value="none">🚫 No Due Date</option>
          </select>
        </div>
      </div>

      {/* View Mode Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex bg-[var(--surface)] border border-[var(--border)] rounded-lg p-1">
          <button
            onClick={() => setViewMode("list")}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              viewMode === "list"
                ? "bg-[var(--primary)] text-white"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            List
          </button>
          <button
            onClick={() => setViewMode("board")}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              viewMode === "board"
                ? "bg-[var(--primary)] text-white"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
            </svg>
            Board
          </button>
        </div>
        {isFiltering && (
          <div className="flex items-center gap-2 text-[var(--text-muted)]">
            <div className="w-4 h-4 border-2 border-[var(--primary)]/30 border-t-[var(--primary)] rounded-full animate-spin" />
            <span className="text-sm">Updating...</span>
          </div>
        )}
      </div>

      {/* Task Views */}
      {viewMode === "list" ? (
        <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden">
          {tasks.length > 0 ? (
            <div className="divide-y divide-[var(--border-subtle)]">
              {tasks.map((task) => {
                const dueStatus = getDueStatus(task.dueDate);
                const priority = priorityStyles[task.priority];
                const status = statusColors[task.status as TaskStatus];
                
                return (
                  <div
                    key={task.id}
                    className="group p-4 hover:bg-[var(--surface-elevated)] transition-colors"
                  >
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <Link href={`/tasks/${task.id}`} className="flex-1 min-w-0 flex items-start gap-3">
                        <span className={`mt-0.5 ${status.text}`}>
                          {status.icon}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium text-[var(--text-primary)] group-hover:text-white transition-colors truncate">
                              {task.title}
                            </h3>
                            {dueStatus.urgent && (
                              <span className="text-[var(--due-overdue)]">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-2 mt-1.5 text-sm">
                            <span className="text-[var(--text-muted)]">{task.category}</span>
                            <span className="text-[var(--border)]">·</span>
                            <span className={`text-xs px-2 py-0.5 rounded font-medium border ${priority?.border || "border-[var(--border)]"} ${priority?.text || "text-[var(--text-muted)]"}`}>
                              {task.priority}
                            </span>
                            <span className="text-[var(--border)]">·</span>
                            <span className={`text-xs px-2 py-0.5 rounded ${dueStatus.bg} ${dueStatus.text}`}>
                              {dueStatus.label}
                            </span>
                          </div>
                        </div>
                      </Link>

                      <div className="flex items-center gap-2">
                        <select
                          value={draftStatuses[task.id] ?? task.status}
                          onChange={(e) => setDraftStatuses((current) => ({ ...current, [task.id]: e.target.value }))}
                          disabled={updating === task.id}
                          className="rounded-lg bg-[var(--background)] border border-[var(--border)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--border-focus)] focus:outline-none disabled:opacity-50"
                        >
                          {taskStatuses.map((s) => (
                            <option key={s} value={s}>
                              {statusLabels[s]}
                            </option>
                          ))}
                        </select>
                        <button
                          onClick={() => handleStatusUpdate(task.id)}
                          disabled={updating === task.id}
                          className="rounded-lg bg-[var(--primary)] hover:bg-[var(--primary-dark)] disabled:opacity-50 px-4 py-2 text-sm font-semibold text-white transition-all active:scale-[0.98]"
                        >
                          {updating === task.id ? "⏳" : "Update"}
                        </button>
                        {message[task.id] && (
                          <span className={`text-xs ${
                            message[task.id] === "Updated" ? "text-[var(--stat-positive)]" :
                            message[task.id] === "Already up to date" ? "text-[var(--text-muted)]" : "text-[var(--stat-negative)]"
                          }`}>
                            {message[task.id]}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--surface-elevated)] flex items-center justify-center">
                <svg className="w-8 h-8 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <p className="text-[var(--text-secondary)] text-lg">No tasks found</p>
              <p className="text-[var(--text-muted)] mt-1">Try adjusting your filters or add a new task</p>
            </div>
          )}
        </div>
      ) : (
        /* Kanban Board View */
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {taskStatuses.map((status) => {
            const statusTasks = kanbanGroups[status] || [];
            const statusConfig = statusColors[status];
            
            return (
              <div key={status} className="flex flex-col">
                {/* Column Header */}
                <div className={`flex items-center justify-between p-3 rounded-t-lg ${statusConfig.bg} border ${statusConfig.border}`}>
                  <div className="flex items-center gap-2">
                    <span>{statusConfig.icon}</span>
                    <span className={`font-semibold ${statusConfig.text}`}>
                      {statusLabels[status]}
                    </span>
                  </div>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full bg-[var(--surface)] ${statusConfig.text}`}>
                    {statusTasks.length}
                  </span>
                </div>
                
                {/* Column Content */}
                <div className="flex-1 p-3 bg-[var(--surface)] border-x border-b border-[var(--border)] rounded-b-lg min-h-[400px] space-y-3">
                  {statusTasks.length > 0 ? (
                    statusTasks.map((task) => {
                      const dueStatus = getDueStatus(task.dueDate);
                      const priority = priorityStyles[task.priority];
                      
                      return (
                        <Link
                          key={task.id}
                          href={`/tasks/${task.id}`}
                          className="block p-3 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:border-[var(--border-focus)] hover:shadow-lg transition-all kanban-card"
                        >
                          <div className="flex items-start gap-2 mb-2">
                            <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${priority?.dot || "bg-[var(--text-muted)]"}`} />
                            <h4 className="font-medium text-[var(--text-primary)] text-sm line-clamp-2">
                              {task.title}
                            </h4>
                          </div>
                          
                          <div className="flex flex-wrap items-center gap-1.5 mt-2">
                            <span className="text-xs text-[var(--text-muted)]">{task.category}</span>
                            {task.dueDate && (
                              <span className={`text-xs px-1.5 py-0.5 rounded ${dueStatus.bg} ${dueStatus.text}`}>
                                {dueStatus.label}
                              </span>
                            )}
                          </div>
                          
                          {dueStatus.urgent && (
                            <div className="mt-2 flex items-center gap-1 text-xs text-[var(--due-overdue)]">
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                              </svg>
                              Urgent
                            </div>
                          )}
                        </Link>
                      );
                    })
                  ) : (
                    <div className="h-24 flex items-center justify-center text-[var(--text-muted)] text-sm border border-dashed border-[var(--border)] rounded-lg">
                      No tasks
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
