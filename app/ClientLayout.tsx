"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { ReminderNotifier } from "@/components/ReminderNotifier";

type NavItem = {
  href: string;
  label: string;
  icon: ReactNode;
  badge?: string;
};

const navItems: NavItem[] = [
  { 
    href: "/", 
    label: "Dashboard", 
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    )
  },
  { 
    href: "/tasks", 
    label: "Tasks", 
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    )
  },
  { 
    href: "/tasks/new", 
    label: "Add Task", 
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
      </svg>
    )
  },
  { 
    href: "/reports", 
    label: "Reports", 
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    )
  },
];

function NavLink({ href, icon, label, isActive }: { href: string; icon: ReactNode; label: string; isActive: boolean }) {
  return (
    <Link 
      href={href} 
      className={`group flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium transition-all duration-200 ${
        isActive 
          ? "bg-[var(--primary)]/15 text-[var(--primary-light)]" 
          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.03]"
      }`}
    >
      <span className={`transition-transform group-hover:scale-110 ${isActive ? "text-[var(--primary-light)]" : ""}`}>
        {icon}
      </span>
      <span>{label}</span>
      {isActive && (
        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[var(--primary-light)]" />
      )}
    </Link>
  );
}

// Quick filter buttons for sidebar
const quickFilters = [
  { label: "Due Today", href: "/tasks?due=today", color: "var(--due-today)" },
  { label: "High Priority", href: "/tasks?priority=HIGH", color: "var(--priority-high)" },
  { label: "Overdue", href: "/tasks?due=overdue", color: "var(--due-overdue)" },
];

export function ClientLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-[var(--border)] bg-[var(--surface)] flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-[var(--border)]">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)] to-violet-600 flex items-center justify-center shadow-lg shadow-[var(--primary)]/20 group-hover:shadow-[var(--primary)]/30 transition-all">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <span className="text-xl font-bold text-[var(--text-primary)]">
                TaskClaw
              </span>
              <p className="text-xs text-[var(--text-muted)]">AI Task Manager</p>
            </div>
          </Link>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink 
              key={item.href} 
              href={item.href}
              icon={item.icon}
              label={item.label}
              isActive={pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))}
            />
          ))}
          
          {/* Quick Filters Section */}
          <div className="mt-8 pt-4 border-t border-[var(--border)]">
            <p className="px-4 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3">
              Quick Filters
            </p>
            {quickFilters.map((filter) => (
              <Link
                key={filter.label}
                href={filter.href}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.03] transition-colors"
              >
                <span 
                  className="w-2 h-2 rounded-full" 
                  style={{ backgroundColor: filter.color }}
                />
                {filter.label}
              </Link>
            ))}
          </div>
        </nav>
        
        <ReminderNotifier />

        {/* Footer */}
        <div className="p-4 border-t border-[var(--border)]">
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.03]">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
              V
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">Viraj Shah</p>
              <p className="text-xs text-[var(--text-muted)]">Team Lead</p>
            </div>
          </div>
        </div>
      </aside>
      
      {/* Main content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-auto">
        <div className="flex-1 p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
