# TaskClaw Page Designs

Complete page-level design specifications for the TaskClaw redesign.

---

## Dashboard Page (`/`)

### Purpose
The entry point. Show quick overview, stats, and immediate actions. Focus on "Today" and "Upcoming".

### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│ [Hero Section]                                          │
│ "AI-Powered Task Management"                            │
│ [Quick add input] [Quick Add button]                    │
├─────────────────────────────────────────────────────────┤
│ [Team Section]                    [View all →]           │
│ [Leo] [Reo] [Nova] [Atlas] [Forge] [Scout]             │
├─────────────────────────────────────────────────────────┤
│ [Stats Overview]                    │ [Active Tasks]    │
│ ┌────────┐ ┌────────┐ ┌────────┐   │ [Task 1]          │
│ │ Total  │ │ Due    │ │ High   │   │ [Task 2]          │
│ │  42    │ │ Today  │ │ Priority│   │ [Task 3]          │
│ └────────┘ └────────┘ └────────┘   │ [Task 4]          │
│                                     │ [Task 5]          │
└─────────────────────────────────────────────────────────┘
```

### Hero Section
- **Background**: Gradient from `indigo-600/20` with radial overlay
- **Title**: "Your tasks, organized." (friendlier than "AI-Powered Task Management")
- **Quick Add**: Prominent input with natural language parsing
- **Placeholder**: "What do you need to do? (e.g., Review Atlas PR by Friday)"

### Stats Cards Row
**5-column grid on desktop:**
1. **Total Tasks** - `text-indigo-400`
2. **Pending** - `text-amber-400`
3. **Due Today** - `text-violet-400`
4. **Overdue** - `text-rose-400` (red if >0)
5. **High Priority** - `text-rose-400`

**Card spec:**
```tsx
<div className="rounded-xl bg-[#18181b] border border-white/[0.06] p-5 hover:border-white/[0.1] transition-colors">
  <p className="text-xs text-zinc-500 uppercase tracking-wider font-medium">Label</p>
  <p className="mt-2 text-3xl font-bold text-indigo-400">42</p>
</div>
```

### Active Tasks Section
- Section header with icon and "View all →" link
- List of 5 most recent/urgent tasks
- Each item shows: status icon, title, category, priority badge
- Hover reveals quick actions (complete, edit)

### Team Section
- Small avatar cards for each team member
- Shows name + role
- Click filters tasks by assignee (future feature)

---

## Tasks List Page (`/tasks`)

### Purpose
Browse, filter, and manage all tasks. Two views: List and Board (Kanban).

### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│ Tasks                                      [+ Add Task] │
│ Manage your tasks efficiently                           │
├─────────────────────────────────────────────────────────┤
│ [Filters Bar]                                           │
│ 🔍 Search...  [Status ▼]  [Priority ▼]  [Due Date ▼]   │
├─────────────────────────────────────────────────────────┤
│ [View Toggle: List | Board]                             │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ [Task List] or [Kanban Board]                          │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Header
- Page title: "Tasks"
- Subtitle: "All your tasks in one place"
- Primary action: "+ Add Task" button (right-aligned)

### Filters Bar
**Four filter inputs in a row:**
1. **Search** - Text input with 🔍 icon
2. **Status** - Select: All, Pending, In Progress, Blocked, Completed
3. **Priority** - Select: All, High, Medium, Low
4. **Due Date** - Select: Any, Today, This Week, Overdue, No Date

**Filter bar container:**
```tsx
<div className="rounded-xl bg-[#18181b] border border-white/[0.06] p-4">
  <div className="grid gap-3 md:grid-cols-4">
    {/* Filters */}
  </div>
</div>
```

### View Toggle
Segmented control for List/Board views:
```tsx
<div className="flex bg-[#0f0f11] rounded-lg p-1 border border-white/[0.06]">
  <button className="...active state...">List</button>
  <button className="...inactive state...">Board</button>
</div>
```

### List View
**Columns (responsive):**
- Status icon + Title (expands)
- Category (hidden on mobile)
- Priority badge
- Due date
- Quick actions (edit, delete)

**Row hover effect:**
```tsx
<div className="group flex items-center gap-4 p-4 hover:bg-[#1f1f23] transition-colors">
  {/* Content - visible always */}
  {/* Actions - visible on hover */}
</div>
```

### Board View (Kanban)
**Three columns:**
1. **To Do** (Pending)
2. **In Progress** (In Progress, Blocked)
3. **Done** (Completed)

**Column spec:**
```tsx
<div className="rounded-xl bg-[#0f0f11] border border-white/[0.06] min-h-[200px]">
  <div className="p-3 border-b border-white/[0.06] flex items-center justify-between">
    <span className="font-medium text-zinc-300">To Do</span>
    <span className="text-xs bg-white/[0.05] px-2 py-0.5 rounded-full">12</span>
  </div>
  <div className="p-3 space-y-2">
    {/* Draggable cards */}
  </div>
</div>
```

**Card spec (Kanban):**
```tsx
<div className="rounded-lg bg-[#18181b] border border-white/[0.06] p-3 cursor-grab active:cursor-grabbing hover:border-white/[0.12] transition-colors">
  <p className="font-medium text-zinc-200 text-sm line-clamp-2">{title}</p>
  <div className="flex items-center gap-2 mt-2">
    {priorityBadge}
    {dueDate}
  </div>
</div>
```

---

## Task Detail Page (`/tasks/[id]`)

### Purpose
View and edit a single task. Show all metadata and provide actions.

### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│ ← Back to Tasks                                         │
├─────────────────────────────────────────────────────────┤
│ [Task Card]                                             │
│ ┌─────────────────────────────────────────────────────┐ │
│ │ [Category] [Priority] [Status]                       │ │
│ │                                                     │ │
│ │ Task Title Goes Here                                │ │
│ │                                                     │ │
│ ├─────────────────────────────────────────────────────┤ │
│ │                                                     │ │
│ │ Description                                         │ │
│ │ This is where the task description would appear.    │ │
│ │                                                     │ │
│ ├─────────────────────────────────────────────────────┤ │
│ │ DETAILS                                             │ │
│ │ ┌──────────────┐ ┌──────────────┐                  │ │
│ │ │ Due Date     │ │ Reminder     │                  │ │
│ │ │ Oct 15, 2024 │ │ Oct 15, 2pm  │                  │ │
│ │ └──────────────┘ └──────────────┘                  │ │
│ │ ┌──────────────┐ ┌──────────────┐                  │ │
│ │ │ Created      │ │ Updated      │                  │ │
│ │ │ Oct 10, 2024 │ │ Oct 12, 2024 │                  │ │
│ │ └──────────────┘ └──────────────┘                  │ │
│ │                                                     │ │
│ ├─────────────────────────────────────────────────────┤ │
│ │ Source: "Submit assignment tomorrow at 6pm"          │ │
│ │                                                     │ │
│ ├─────────────────────────────────────────────────────┤ │
│ │ [Mark Complete] [Archive]                           │ │
│ └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### Header
- Back link: "← Back to Tasks"
- Category tag, Priority badge, Status badge (inline)
- Title: Large, prominent

### Metadata Grid
**4 info cards in a 2×2 grid:**
- Due Date (formatted: "Monday, October 15, 2024")
- Reminder Time
- Created Date
- Last Updated

**Card spec:**
```tsx
<div className="rounded-xl bg-[#0f0f11] border border-white/[0.06] p-4">
  <p className="text-xs text-zinc-500 uppercase tracking-wider font-medium mb-1">Label</p>
  <p className="text-zinc-200">Value</p>
</div>
```

### Source Text (if applicable)
Show the original natural language input that created this task:
```tsx
<div className="rounded-xl bg-[#0f0f11] border border-white/[0.06] p-4">
  <p className="text-xs text-zinc-500 uppercase tracking-wider font-medium mb-2">Source</p>
  <p className="text-zinc-400 italic">"{sourceText}"</p>
</div>
```

### Actions
- Primary: "Mark Complete" (or "Reopen" if completed)
- Secondary: "Edit" (opens edit modal/page)
- Danger: "Archive" (with confirmation)

---

## New Task Page (`/tasks/new`)

### Purpose
Create tasks via natural language or manual form. Streamlined for speed.

### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│ Create Task                                ← Back      │
│ Add a new task                                        │
├─────────────────────────────────────────────────────────┤
│ [Natural Language]          │ [Manual Form]           │
│                             │                         │
│ ┌─────────────────────────┐ │ ┌─────────────────────┐ │
│ │ ✨ Natural Language       │ │ │ ⚙️ Manual Entry     │ │
│ │ Just type what you need   │ │ │ Fill in the details │ │
│ ├─────────────────────────┤ │ ├─────────────────────┤ │
│ │                         │ │ │ Title *             │ │
│ │ [                        │ │ │ [________________]  │ │
│ │  Describe your task...   │ │ │                     │ │
│ │  Review Atlas PR by      │ │ │ Description         │ │
│ │  Friday 5pm              │ │ │ [                ]  │ │
│ │                        ] │ │ │ [                ]  │ │
│ │                         │ │ │                     │ │
│ │ [Parse & Create]        │ │ │ Category            │ │
│ └─────────────────────────┘ │ │ [Other        ▼]  │ │
│                             │ │                     │ │
│                             │ │ [Priority] [Status] │ │
│                             │ │ [Low ▼]    [Pending ▼]│
│                             │ │                     │ │
│                             │ │ [Due Date] [Reminder│ │
│                             │ │ [________]  [______]│ │
│                             │ │                     │ │
│                             │ │ [    Create Task   ]│ │
│                             │ │ └─────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### Two-Column Layout
- Left: Natural Language (faster, recommended)
- Right: Manual Entry (full control)

### Natural Language Card
- Icon: ✨ (Sparkles)
- Title: "Natural Language"
- Subtitle: "Just type what you need"
- Large textarea for input
- Single "Parse & Create" button

### Manual Entry Card
- Icon: ⚙️ (Settings/Gear)
- Title: "Manual Entry"
- Subtitle: "Fill in the details yourself"
- Full form with all fields
- Two-column layout for related fields (Priority/Status, Due Date/Reminder)

### UX Copy Improvements
- Instead of "Add a new task using natural language or fill in the details manually"
- Use: "Quick mode: Just describe it. Detailed mode: Fill it out."

---

## Reports Page (`/reports`)

### Purpose
Show productivity insights. What's done, what's due, trends.

### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│ Reports                                    ← Dashboard   │
│ Your productivity at a glance                         │
├─────────────────────────────────────────────────────────┤
│ [Daily Summary Card]                                    │
│ ┌─────────────────────────────────────────────────────┐ │
│ │ 📅 Daily Summary                                    │ │
│ │ Tasks requiring attention today                     │ │
│ ├─────────────────────────────────────────────────────┤ │
│ │ You have 5 pending tasks today.                     │ │
│ │                                                     │ │
│ │ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐    │ │
│ │ │ High        │ │ Due Today   │ │ Overdue     │    │ │
│ │ │ Priority    │ │             │ │             │    │ │
│ │ │ • Task 1    │ │ • Task 3    │ │ • Task 5    │    │ │
│ │ │ • Task 2    │ │ • Task 4    │ │             │    │ │
│ │ └─────────────┘ └─────────────┘ └─────────────┘    │ │
│ └─────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────┤
│ [Weekly Stats Card]                                     │
│ ┌─────────────────────────────────────────────────────┐ │
│ │ 📈 Weekly Productivity                              │ │
│ │ This week's task statistics                         │ │
│ ├─────────────────────────────────────────────────────┤ │
│ │ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐        │ │
│ │ │Created │ │Complete│ │Pending │ │Overdue │        │ │
│ │ │  12    │ │   8    │ │   4    │ │   2    │        │ │
│ │ └────────┘ └────────┘ └────────┘ └────────┘        │ │
│ │                                                     │ │
│ │ Most Active Category: Development                   │ │
│ └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### Daily Summary Section
**Three priority lists:**
1. **High Priority** - Rose accent border
2. **Due Today** - Violet accent border
3. **Overdue** - Amber accent border

**List card spec:**
```tsx
<div className="rounded-xl border border-white/[0.06] p-4 border-l-4 border-l-rose-500/50 bg-rose-500/[0.03]">
  <div className="flex items-center justify-between mb-3">
    <h3 className="font-semibold text-zinc-200">High Priority</h3>
    <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-rose-500/20 text-rose-300">
      {count}
    </span>
  </div>
  {/* List items */}
</div>
```

### Weekly Stats Section
**Stats row:**
- Created (indigo)
- Completed (emerald)
- Pending (amber)
- Overdue (rose)
- Most Active Category (violet, spans 2 columns)

### Future Enhancements
- Completion rate chart
- Tasks by category pie chart
- Daily completion trend line
- Comparison to previous week

---

## Responsive Breakpoints

### Mobile First Approach
```
sm: 640px   - Phone landscape
md: 768px   - Tablet
lg: 1024px  - Laptop
xl: 1280px  - Desktop
```

### Common Patterns

#### Grid Adaptations
```tsx
// Stats: 2 cols → 3 cols → 5 cols
<div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">

// Task lists: Full → Side-by-side
<div className="grid gap-6 lg:grid-cols-2">

// Filters: Stack → Row
<div className="grid gap-3 md:grid-cols-4">
```

#### Typography Adaptations
```tsx
// Hero title
<h1 className="text-3xl md:text-4xl lg:text-5xl">

// Page titles
<h1 className="text-2xl md:text-3xl">
```

#### Navigation
- Desktop: Horizontal nav in header
- Mobile: Bottom tab bar or hamburger menu

---

## UX Copy Guidelines

### Tone
- **Friendly, not robotic**: "What do you need to do?" not "Enter task description"
- **Action-oriented**: "Quick Add" not "Submit"
- **Encouraging**: "You're on track!" not "Statistics"

### Button Labels
| Avoid | Use |
|-------|-----|
| Submit | Create Task |
| Delete | Archive |
| Parse | Parse & Create |
| View | See Details |

### Empty States
| Avoid | Use |
|-------|-----|
| No data available | No tasks yet — add your first one! |
| Error loading | Something went wrong. Try refreshing. |

### Placeholders
| Avoid | Use |
|-------|-----|
| Enter title... | What needs to be done? |
| Enter description... | Add more details (optional) |
| Search... | Find tasks... |

---

## Keyboard Shortcuts

### Global
- `Cmd/Ctrl + K` - Quick add task
- `Cmd/Ctrl + /` - Show shortcuts
- `Esc` - Close modal/go back

### Tasks Page
- `N` - New task
- `F` - Focus search
- `1/2/3/4` - Filter by status

### Task Detail
- `E` - Edit task
- `C` - Complete/reopen
- `D` - Archive (with confirmation)
