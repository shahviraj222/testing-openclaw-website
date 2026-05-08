# TaskClaw Design System

A modern, dark-first design system for AI-powered task management. Built for clarity, speed, and developer productivity.

---

## Color Palette

### Core Background Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--background` | `#0b0c10` | Page background |
| `--foreground` | `#f1f5f9` | Primary text |
| `--surface` | `#15161b` | Card/container backgrounds |
| `--surface-elevated` | `#1e2028` | Elevated surfaces, hover states |
| `--surface-hover` | `#252836` | Hover states for interactive elements |

> **Note:** Code currently uses `#0f0f11` and `#18181b` for surfaces. Standardize to the design tokens above.

### Primary Color (Indigo)
| Token | Value | Usage |
|-------|-------|-------|
| `--primary` | `#6366f1` | Buttons, links, accents |
| `--primary-light` | `#818cf8` | Hover states |
| `--primary-dark` | `#4f46e5` | Active states |
| `--primary-muted` | `rgba(99, 102, 241, 0.15)` | Subtle backgrounds |

### Semantic Colors

#### Status Colors
| Token | Value | Meaning |
|-------|-------|---------|
| `--status-pending` | `#94a3b8` | ⏳ Pending |
| `--status-inprogress` | `#3b82f6` | ▶️ In Progress |
| `--status-blocked` | `#f59e0b` | 🚫 Blocked |
| `--status-completed` | `#22c55e` | ✅ Completed |

#### Priority Colors
| Token | Value | Meaning |
|-------|-------|---------|
| `--priority-high` | `#ef4444` | 🔴 High priority |
| `--priority-medium` | `#f59e0b` | 🟡 Medium priority |
| `--priority-low` | `#10b981` | 🟢 Low priority |

> **Design Principle:** Priority uses color as the primary signal. Red = urgent/action needed, Yellow = attention, Green = calm/low stress.

#### Due Date Colors
| Token | Value | Meaning |
|-------|-------|---------|
| `--due-overdue` | `#ef4444` | Past due (urgent) |
| `--due-today` | `#f97316` | Due today (warning) |
| `--due-soon` | `#eab308` | Within 3 days (notice) |
| `--due-normal` | `#64748b` | Normal timeframe |
| `--due-far` | `#10b981` | More than 7 days (safe) |

### Team/Agent Colors
| Agent | Gradient | Usage |
|-------|----------|-------|
| Leo | `violet-500 → purple-600` | CTO avatar, highlights |
| Reo | `cyan-500 → blue-600` | Resource Manager avatar |
| Nova | `amber-500 → orange-600` | Product avatar |
| Atlas | `emerald-500 → teal-600` | Architect avatar |
| Forge | `rose-500 → pink-600` | Build Lead avatar |
| Scout | `indigo-500 → violet-600` | QA avatar |

### Border & Divider Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--border` | `rgba(255, 255, 255, 0.06)` | Default borders |
| `--border-subtle` | `rgba(255, 255, 255, 0.04)` | Very subtle dividers |
| `--border-focus` | `rgba(99, 102, 241, 0.5)` | Focus rings |

### Text Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--text-primary` | `#f1f5f9` | Headings, primary content |
| `--text-secondary` | `#94a3b8` | Body text, descriptions |
| `--text-muted` | `#64748b` | Placeholders, hints |
| `--text-inverse` | `#0b0c10` | Text on colored backgrounds |

---

## Typography Scale

### Font Stack
```css
font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, sans-serif;
```

### Type Scale
| Level | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| **Display** | 3rem (48px) | 700 | 1.1 | Hero headings |
| **H1** | 2.25rem (36px) | 700 | 1.2 | Page titles |
| **H2** | 1.5rem (24px) | 600 | 1.3 | Section headings |
| **H3** | 1.25rem (20px) | 600 | 1.4 | Card titles |
| **Body** | 1rem (16px) | 400 | 1.6 | Paragraphs |
| **Small** | 0.875rem (14px) | 400 | 1.5 | Secondary text |
| **Caption** | 0.75rem (12px) | 500 | 1.4 | Labels, badges |

### Section Headers Pattern
```css
.section-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--border);
  margin-bottom: 1rem;
}

.section-title {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
}
```

---

## Spacing System

### Base Scale (4px grid)
| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 0.25rem (4px) | Tight gaps |
| `--space-2` | 0.5rem (8px) | Icon gaps |
| `--space-3` | 0.75rem (12px) | Small padding |
| `--space-4` | 1rem (16px) | Default padding |
| `--space-6` | 1.5rem (24px) | Section gaps |
| `--space-8` | 2rem (32px) | Large sections |
| `--space-10` | 2.5rem (40px) | Hero sections |

### Container Widths
| Token | Value | Usage |
|-------|-------|-------|
| `--container-sm` | 640px | Narrow forms |
| `--container-md` | 768px | Standard content |
| `--container-lg` | 1024px | Main layout |
| `--container-xl` | 1200px | Maximum width |

---

## Shadow/Elevation System

### Shadows
| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.3)` | Subtle elevation |
| `--shadow-md` | `0 4px 12px rgba(0,0,0,0.25)` | Cards, dropdowns |
| `--shadow-lg` | `0 8px 24px rgba(0,0,0,0.3)` | Modals, elevated cards |
| `--shadow-xl` | `0 16px 48px rgba(0,0,0,0.35)` | Overlays, dialogs |

### Glow Effects
| Token | Value | Usage |
|-------|-------|-------|
| `--glow-primary` | `0 0 20px rgba(99, 102, 241, 0.3)` | Focus states |
| `--glow-rose` | `0 0 20px rgba(239, 68, 68, 0.2)` | Danger highlights |
| `--glow-emerald` | `0 0 20px rgba(34, 197, 94, 0.2)` | Success highlights |

### Button Shadows
```css
/* Primary button shadow */
box-shadow: 0 0 20px rgba(99, 102, 241, 0.3);

/* Hover enhancement */
box-shadow: 0 0 30px rgba(99, 102, 241, 0.4);
```

---

## Border Radius System

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 0.375rem (6px) | Small elements |
| `--radius-md` | 0.5rem (8px) | Inputs, badges |
| `--radius-lg` | 0.75rem (12px) | Cards, buttons |
| `--radius-xl` | 1rem (16px) | Large cards |
| `--radius-2xl` | 1.5rem (24px) | Hero sections |
| `--radius-full` | 9999px | Pills, avatars |

---

## Animation Timing

### Durations
| Token | Value | Usage |
|-------|-------|-------|
| `--duration-instant` | 100ms | Micro-interactions |
| `--duration-fast` | 150ms | Hovers, toggles |
| `--duration-normal` | 200ms | Standard transitions |
| `--duration-slow` | 300ms | Page transitions |
| `--duration-slower` | 500ms | Complex animations |

### Easing Functions
| Token | Value | Usage |
|-------|-------|-------|
| `--ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | Standard exits |
| `--ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | Symmetric |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Bouncy (buttons) |

### Keyframe Animations

#### Fade In
```css
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
/* duration: 400ms, easing: ease-out */
```

#### Slide In
```css
@keyframes slideIn {
  from { opacity: 0; transform: translateX(-12px); }
  to { opacity: 1; transform: translateX(0); }
}
/* duration: 300ms, easing: ease-out */
```

#### Scale In
```css
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
/* duration: 300ms, easing: ease-out */
```

#### Pulse Subtle
```css
@keyframes pulse-subtle {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}
/* duration: 2000ms, easing: ease-in-out, infinite */
```

#### Shimmer (Loading)
```css
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
/* For skeleton loading states */
```

---

## Icon System

### Current Approach
Using emoji for speed and clarity. Consider migrating to Lucide icons for consistency.

### Recommended Icon Set
**Lucide React** - Clean, consistent, tree-shakeable.

```bash
npm install lucide-react
```

### Icon Mapping (Current → Recommended)
| Current | Purpose | Lucide Alternative |
|---------|---------|-------------------|
| ✓ | App logo | CheckCircle |
| 📝 | Tasks | ClipboardList |
| ➕ | Add | Plus |
| 📊 | Reports | BarChart3 |
| ⏳ | Pending | Clock |
| ▶️ | In Progress | PlayCircle |
| 🚫 | Blocked | AlertCircle |
| ✅ | Completed | CheckCircle2 |
| 🔴 | High priority | Flag (red) |
| 🟡 | Medium priority | Flag (amber) |
| 🟢 | Low priority | Flag (emerald) |
| 🔍 | Search | Search |
| ← | Back | ArrowLeft |
| ✨ | Magic | Sparkles |
| ⚙️ | Settings | Settings |
| 📅 | Calendar | Calendar |
| 📈 | Stats | TrendingUp |
| 👥 | Team | Users |

### Icon Sizes
| Size | Value | Usage |
|------|-------|-------|
| xs | 14px | Inline text |
| sm | 16px | Badges, small buttons |
| md | 20px | Standard UI |
| lg | 24px | Navigation, headers |
| xl | 32px | Feature highlights |

---

## Focus & Accessibility

### Focus Styles
```css
:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}
```

### Selection
```css
::selection {
  background: rgba(99, 102, 241, 0.3);
  color: var(--foreground);
}
```

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Scrollbar Styling

```css
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: var(--background);
}

::-webkit-scrollbar-thumb {
  background: #334155;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #475569;
}
```

---

## Card Patterns

### Standard Card
```css
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.card-hover {
  transition: all 0.2s ease;
}

.card-hover:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}
```

### Elevated Card
```css
.card-elevated {
  background: var(--surface-elevated);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
}
```

---

## Usage Summary

### Quick Reference
- **Backgrounds**: `#0b0c10` (page), `#15161b` (cards), `#1e2028` (elevated)
- **Text**: `#f1f5f9` (primary), `#94a3b8` (secondary), `#64748b` (muted)
- **Primary**: `#6366f1` with hover `#818cf8`
- **Danger**: `#ef4444` (overdue, high priority, delete)
- **Success**: `#22c55e` (completed, safe due dates)
- **Warning**: `#f59e0b` (blocked, medium priority)
- **Border radius**: Cards use `rounded-xl` (12px), Buttons use `rounded-xl` or `rounded-lg`
- **Shadows**: Cards get subtle shadow on hover; buttons get glow effect
