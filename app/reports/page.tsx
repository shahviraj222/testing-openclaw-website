import { dailySummary, weeklyReport } from "@/lib/reports";
import Link from "next/link";



export default async function ReportsPage() {
  const daily = await dailySummary();
  const weekly = await weeklyReport();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Reports</h1>
          <p className="text-zinc-500 mt-1">Team productivity insights</p>
        </div>
        <Link
          href="/"
          className="text-zinc-400 hover:text-zinc-300 transition-colors text-sm font-medium"
        >
          ← Back to Dashboard
        </Link>
      </div>

      {/* Daily Summary */}
      <div className="rounded-xl bg-[#18181b] border border-white/[0.06] overflow-hidden">
        <div className="p-6 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-lg shadow-lg">
              📅
            </div>
            <div>
              <h2 className="text-lg font-semibold text-zinc-200">Daily Summary</h2>
              <p className="text-sm text-zinc-500">Tasks requiring attention today</p>
            </div>
          </div>
        </div>
        <div className="p-6">
          <p className="text-zinc-400 mb-6">
            You have <span className="text-indigo-400 font-semibold">{daily.pendingCount}</span> pending tasks today.
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            <ReportList 
              title="High Priority" 
              items={daily.highPriority.map(t => t.title)} 
              accent="rose"
              count={daily.highPriority.length}
            />
            <ReportList 
              title="Due Today" 
              items={daily.dueToday.map(t => t.title)} 
              accent="violet"
              count={daily.dueToday.length}
            />
            <ReportList 
              title="Overdue" 
              items={daily.overdue.map(t => t.title)} 
              accent="amber"
              count={daily.overdue.length}
            />
          </div>
        </div>
      </div>

      {/* Weekly Stats */}
      <div className="rounded-xl bg-[#18181b] border border-white/[0.06] overflow-hidden">
        <div className="p-6 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-lg shadow-lg">
              📈
            </div>
            <div>
              <h2 className="text-lg font-semibold text-zinc-200">Weekly Productivity</h2>
              <p className="text-sm text-zinc-500">This week&apos;s task statistics</p>
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            <StatBox label="Created" value={weekly.created} color="indigo" />
            <StatBox label="Completed" value={weekly.completed} color="emerald" />
            <StatBox label="Pending" value={weekly.pending} color="amber" />
            <StatBox label="Overdue" value={weekly.overdue} color="rose" />
            <div className="rounded-xl bg-[#0f0f11] border border-white/[0.06] p-5 md:col-span-2">
              <p className="text-xs text-zinc-500 uppercase tracking-wider font-medium mb-1">Most Active Category</p>
              <p className="text-xl font-semibold text-violet-300">{weekly.mostActiveCategory || "—"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReportList({ 
  title, 
  items, 
  accent, 
  count 
}: { 
  title: string; 
  items: string[]; 
  accent: "rose" | "violet" | "amber";
  count: number;
}) {
  const accentStyles = {
    rose: "border-l-4 border-rose-500/50 bg-rose-500/[0.03]",
    violet: "border-l-4 border-violet-500/50 bg-violet-500/[0.03]",
    amber: "border-l-4 border-amber-500/50 bg-amber-500/[0.03]",
  };

  const badgeColors = {
    rose: "bg-rose-500/20 text-rose-300",
    violet: "bg-violet-500/20 text-violet-300",
    amber: "bg-amber-500/20 text-amber-300",
  };

  return (
    <div className={`rounded-xl border border-white/[0.06] p-4 ${accentStyles[accent]}`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-zinc-200">{title}</h3>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${badgeColors[accent]}`}>
          {count}
        </span>
      </div>
      {items.length > 0 ? (
        <ul className="space-y-2">
          {items.map((item, i) => (
            <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
              <span className="text-zinc-600 mt-0.5">{i + 1}.</span>
              <span className="truncate">{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-zinc-500 italic">No tasks</p>
      )}
    </div>
  );
}

function StatBox({ label, value, color }: { label: string; value: number; color: "indigo" | "emerald" | "amber" | "rose" }) {
  const colorClasses = {
    indigo: "text-indigo-400",
    emerald: "text-emerald-400",
    amber: "text-amber-400",
    rose: "text-rose-400",
  };

  return (
    <div className="rounded-xl bg-[#0f0f11] border border-white/[0.06] p-5">
      <p className="text-xs text-zinc-500 uppercase tracking-wider font-medium mb-1">{label}</p>
      <p className={`text-2xl font-bold ${colorClasses[color]}`}>{value}</p>
    </div>
  );
}
