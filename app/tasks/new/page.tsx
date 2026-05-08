"use client";

import { createManualTask, createNaturalTask } from "@/app/actions";
import Link from "next/link";

// Helper to show picker with fallback
const handleShowPicker = (e: React.FocusEvent<HTMLInputElement> | React.MouseEvent<HTMLInputElement>) => {
  const target = e.currentTarget;
  if (typeof target.showPicker === "function") {
    try {
      target.showPicker();
    } catch {
      // Browser may reject showPicker outside a direct user activation; native click/focus still works.
    }
  }
};

export default function NewTaskPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Create Task</h1>
          <p className="text-zinc-500 mt-1">Add a new task using natural language or fill in the details manually</p>
        </div>
        <Link
          href="/tasks"
          className="text-zinc-400 hover:text-zinc-300 transition-colors text-sm font-medium"
        >
          ← Back to Tasks
        </Link>
      </div>

      {/* Forms Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Natural Language */}
        <div className="rounded-xl bg-[#18181b] border border-white/[0.06] overflow-hidden">
          <div className="p-6 border-b border-white/[0.06]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-lg shadow-lg">
                ✨
              </div>
              <div>
                <h2 className="text-lg font-semibold text-zinc-200">Natural Language</h2>
                <p className="text-sm text-zinc-500">Just type what you need</p>
              </div>
            </div>
          </div>
          <div className="p-6">
            <form action={createNaturalTask} className="space-y-4">
              <div>
                <label htmlFor="natural-text" className="block text-sm font-medium text-zinc-400 mb-2">
                  Describe your task
                </label>
                <textarea
                  id="natural-text"
                  name="text"
                  required
                  rows={4}
                  className="w-full rounded-xl bg-[#0f0f11] border border-white/[0.06] px-4 py-3 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500/50 focus:outline-none transition-colors resize-none"
                  placeholder="e.g., Submit assignment tomorrow at 6 PM or Review PR from Atlas by Friday"
                />
              </div>
              <button className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 px-5 py-3 font-semibold text-white transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 active:scale-[0.98]">
                Parse & Create
              </button>
            </form>
          </div>
        </div>

        {/* Manual Entry */}
        <div className="rounded-xl bg-[#18181b] border border-white/[0.06] overflow-hidden">
          <div className="p-6 border-b border-white/[0.06]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-lg shadow-lg">
                ⚙️
              </div>
              <div>
                <h2 className="text-lg font-semibold text-zinc-200">Manual Entry</h2>
                <p className="text-sm text-zinc-500">Fill in the details yourself</p>
              </div>
            </div>
          </div>
          <div className="p-6">
            <form action={createManualTask} className="space-y-4">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-zinc-400 mb-2">
                  Task Title <span className="text-indigo-400">*</span>
                </label>
                <input
                  id="title"
                  name="title"
                  required
                  placeholder="What needs to be done?"
                  className="w-full rounded-xl bg-[#0f0f11] border border-white/[0.06] px-4 py-3 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500/50 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-zinc-400 mb-2">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={3}
                  placeholder="Add more details (optional)"
                  className="w-full rounded-xl bg-[#0f0f11] border border-white/[0.06] px-4 py-3 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500/50 focus:outline-none transition-colors resize-none"
                />
              </div>

              <div>
                <label htmlFor="category" className="block text-sm font-medium text-zinc-400 mb-2">
                  Category
                </label>
                <input
                  id="category"
                  name="category"
                  placeholder="e.g., Work, Personal, Health"
                  defaultValue="Other"
                  className="w-full rounded-xl bg-[#0f0f11] border border-white/[0.06] px-4 py-3 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500/50 focus:outline-none transition-colors"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="priority" className="block text-sm font-medium text-zinc-400 mb-2">
                    Priority
                  </label>
                  <select
                    id="priority"
                    name="priority"
                    defaultValue="MEDIUM"
                    className="w-full rounded-xl bg-[#0f0f11] border border-white/[0.06] px-4 py-3 text-zinc-100 focus:border-indigo-500/50 focus:outline-none transition-colors"
                  >
                    <option value="LOW">🟢 Low</option>
                    <option value="MEDIUM">🟡 Medium</option>
                    <option value="HIGH">🔴 High</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="status" className="block text-sm font-medium text-zinc-400 mb-2">
                    Status
                  </label>
                  <select
                    id="status"
                    name="status"
                    defaultValue="PENDING"
                    className="w-full rounded-xl bg-[#0f0f11] border border-white/[0.06] px-4 py-3 text-zinc-100 focus:border-indigo-500/50 focus:outline-none transition-colors"
                  >
                    <option value="PENDING">⏳ Pending</option>
                    <option value="IN_PROGRESS">▶️ In Progress</option>
                    <option value="BLOCKED">🚫 Blocked</option>
                    <option value="COMPLETED">✅ Completed</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="dueDate" className="block text-sm font-medium text-zinc-400 mb-2">
                    Due Date
                  </label>
                  <input
                    id="dueDate"
                    name="dueDate"
                    type="date"
                    className="w-full rounded-xl bg-[#0f0f11] border border-white/[0.06] px-4 py-3 text-zinc-100 focus:border-indigo-500/50 focus:outline-none transition-colors cursor-pointer"
                    onClick={handleShowPicker}
                    onFocus={handleShowPicker}
                  />
                </div>
                <div>
                  <label htmlFor="reminderTime" className="block text-sm font-medium text-zinc-400 mb-2">
                    Reminder Time
                  </label>
                  <input
                    id="reminderTime"
                    name="reminderTime"
                    type="datetime-local"
                    className="w-full rounded-xl bg-[#0f0f11] border border-white/[0.06] px-4 py-3 text-zinc-100 focus:border-indigo-500/50 focus:outline-none transition-colors cursor-pointer"
                    onClick={handleShowPicker}
                    onFocus={handleShowPicker}
                  />
                </div>
              </div>

              <button className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 px-5 py-3 font-semibold text-white transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 active:scale-[0.98]">
                Create Task
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
