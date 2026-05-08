# TaskClaw UI Patterns

Reusable component patterns for consistent, polished interfaces.

---

## Button Variants

### 1. Primary Button
The main action button. Use for "Create", "Save", "Submit" actions.

```tsx
<button className="rounded-xl bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 font-semibold text-white transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 active:scale-[0.98]">
  Button Text
</button>
```

**Specs:**
- Background: `bg-indigo-600` → `bg-indigo-500` on hover
- Border radius: `rounded-xl` (12px)
- Padding: `px-5 py-2.5` (20px × 10px)
- Shadow: `shadow-lg shadow-indigo-500/20` → `shadow-indigo-500/30` on hover
- Active: `active:scale-[0.98]`

---

### 2. Secondary Button
For secondary actions. Use for "Cancel", "Back", "Learn more".

```tsx
<button className="rounded-xl bg-white/[0.05] hover:bg-white/[0.08] border border-white/[0.08] hover:border-white/[0.12] px-5 py-2.5 font-medium text-zinc-300 hover:text-white transition-all active:scale-[0.98]">
  Secondary Action
</button>
```

**Specs:**
- Background: `bg-white/[0.05]` → `bg-white/[0.08]` on hover
- Border: `border-white/[0.08]` → `border-white/[0.12]` on hover
- Text: `text-zinc-300` → `text-white` on hover

---

### 3. Ghost Button
Minimal button. Use for icon actions, "View all" links.

```tsx
<button className="rounded-lg px-4 py-2 text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03] transition-colors font-medium">
  Ghost Action
</button>
```

**Specs:**
- No border, subtle background on hover
- Text: `text-zinc-400` → `text-zinc-200`

---

### 4. Danger Button
Destructive actions. Use for "Delete", "Archive", "Remove".

```tsx
<button className="rounded-xl bg-rose-600/80 hover:bg-rose-600 px-5 py-2.5 font-semibold text-white transition-colors">
  Archive
</button>
```

**Specs:**
- Background: `bg-rose-600/80` → `bg-rose-600` on hover
- Use `/80` variant for less aggressive appearance

---

### 5. Icon Button
For actions represented by icons only.

```tsx
<button className="w-9 h-9 rounded-lg flex items-center justify-center text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.05] transition-colors">
  <Icon size={18} />
</button>
```

---

## Card Styles

### 1. Standard Card
Default container for content.

```tsx
<div className="rounded-xl bg-[#18181b] border border-white/[0.06] overflow-hidden">
  {/* Content */}
</div>
```

**Specs:**
- Background: `#18181b` (or `--surface`)
- Border: `border-white/[0.06]`
- Border radius: `rounded-xl` (12px)
- Overflow: `overflow-hidden` (for clean edges)

---

### 2. Card with Header
Cards that have a distinct header section.

```tsx
<div className="rounded-xl bg-[#18181b] border border-white/[0.06] overflow-hidden">
  <div className="p-6 border-b border-white/[0.06]">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-lg shadow-lg">
        📅
      </div>
      <div>
        <h2 className="text-lg font-semibold text-zinc-200">Card Title</h2>
        <p className="text-sm text-zinc-500">Card description</p>
      </div>
    </div>
  </div>
  <div className="p-6">
    {/* Body content */}
  </div>
</div>
```

**Header Pattern:**
- Header padding: `p-6`
- Header border: `border-b border-white/[0.06]`
- Icon: `w-10 h-10` with gradient background
- Title: `text-lg font-semibold text-zinc-200`
- Description: `text-sm text-zinc-500`

---

### 3. Stat Card
Small cards for displaying metrics.

```tsx
<div className="rounded-xl bg-[#18181b] border border-white/[0.06] p-5 hover:border-white/[0.1] transition-colors">
  <p className="text-xs text-zinc-500 uppercase tracking-wider font-medium">Label</p>
  <p className="mt-2 text-3xl font-bold text-indigo-400">42</p>
</div>
```

---

### 4. Hoverable Card
Cards that lift on hover.

```tsx
<div className="rounded-xl bg-[#18181b] border border-white/[0.06] p-4 hover:bg-[#1f1f23] hover:border-white/[0.12] transition-all duration-200 cursor-pointer">
  {/* Content */}
</div>
```

---

## Input Styles

### 1. Text Input
Standard text input.

```tsx
<input
  className="w-full rounded-xl bg-[#0f0f11] border border-white/[0.06] px-4 py-3 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500/50 focus:outline-none transition-colors"
  placeholder="Enter text..."
/>
```

**Specs:**
- Background: `bg-[#0f0f11]`
- Border: `border-white/[0.06]` → `focus:border-indigo-500/50`
- Border radius: `rounded-xl`
- Padding: `px-4 py-3`
- Text: `text-zinc-100`
- Placeholder: `placeholder:text-zinc-600`

---

### 2. Input with Icon
Input with a leading icon.

```tsx
<div className="relative">
  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">🔍</span>
  <input
    className="w-full rounded-lg bg-[#0f0f11] border border-white/[0.06] pl-10 pr-4 py-2.5 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500/50 focus:outline-none transition-colors"
    placeholder="Search..."
  />
</div>
```

---

### 3. Textarea
Multi-line text input.

```tsx
<textarea
  rows={4}
  className="w-full rounded-xl bg-[#0f0f11] border border-white/[0.06] px-4 py-3 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500/50 focus:outline-none transition-colors resize-none"
  placeholder="Enter description..."
/>
```

**Specs:**
- `resize-none` to prevent resizing (or use `resize-y` for vertical only)

---

### 4. Select Dropdown
Native select styling.

```tsx
<select
  className="w-full rounded-xl bg-[#0f0f11] border border-white/[0.06] px-4 py-3 text-zinc-100 focus:border-indigo-500/50 focus:outline-none transition-colors appearance-none cursor-pointer"
>
  <option value="">Select option...</option>
</select>
```

**Specs:**
- `appearance-none` removes default browser styling
- May need custom arrow icon via background image

---

### 5. Date Input
Date picker input.

```tsx
<input
  type="date"
  className="w-full rounded-xl bg-[#0f0f11] border border-white/[0.06] px-4 py-3 text-zinc-100 focus:border-indigo-500/50 focus:outline-none transition-colors cursor-pointer"
/>
```

---

## Badge/Tag Styles

### 1. Priority Badge
Shows task priority.

```tsx
// High Priority
<span className="text-xs px-2 py-1 rounded-lg font-medium border bg-rose-500/10 text-rose-300 border-rose-500/20">
  HIGH
</span>

// Medium Priority
<span className="text-xs px-2 py-1 rounded-lg font-medium border bg-amber-500/10 text-amber-300 border-amber-500/20">
  MEDIUM
</span>

// Low Priority
<span className="text-xs px-2 py-1 rounded-lg font-medium border bg-emerald-500/10 text-emerald-300 border-emerald-500/20">
  LOW
</span>
```

---

### 2. Status Badge
Shows task status.

```tsx
// Pending
<span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0f0f11] text-xs font-medium text-zinc-400 border border-white/[0.06]">
  <span>⏳</span>
  Pending
</span>

// In Progress
<span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-500/10 text-xs font-medium text-blue-300 border border-blue-500/20">
  <span>▶️</span>
  In Progress
</span>

// Completed
<span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-xs font-medium text-emerald-300 border border-emerald-500/20">
  <span>✅</span>
  Completed
</span>
```

---

### 3. Category Tag
Shows task category.

```tsx
<span className="px-2.5 py-1 rounded-lg bg-[#0f0f11] text-xs font-medium text-zinc-400 border border-white/[0.06]">
  {category}
</span>
```

---

### 4. Count Badge
Shows counts in headers.

```tsx
<span className="text-xs px-2 py-0.5 rounded-full font-medium bg-rose-500/20 text-rose-300">
  5
</span>
```

---

## Empty State Patterns

### 1. Simple Empty State
For lists with no items.

```tsx
<div className="p-12 text-center">
  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/[0.03] flex items-center justify-center">
    <span className="text-3xl">📝</span>
  </div>
  <p className="text-zinc-400 text-lg">No tasks yet</p>
  <p className="text-zinc-500 mt-1">Add your first task to get started</p>
  <div className="mt-6">
    <Link href="/tasks/new" className="...primary button...">
      Add Task
    </Link>
  </div>
</div>
```

---

### 2. Filtered Empty State
When filters return no results.

```tsx
<div className="p-12 text-center">
  <p className="text-zinc-400 text-lg">No tasks found</p>
  <p className="text-zinc-500 mt-1">Try adjusting your filters or add a new task</p>
  <button
    onClick={clearFilters}
    className="mt-4 text-indigo-400 hover:text-indigo-300 font-medium"
  >
    Clear filters
  </button>
</div>
```

---

## Loading States

### 1. Spinner
Standard loading spinner.

```tsx
<div className="w-5 h-5 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
```

**Sizes:**
- Small: `w-4 h-4 border-2`
- Medium: `w-5 h-5 border-2`
- Large: `w-8 h-8 border-3`

---

### 2. Skeleton Loading
Placeholder for content while loading.

```tsx
// Skeleton card
<div className="animate-pulse">
  <div className="h-4 bg-white/[0.05] rounded w-1/3 mb-4"></div>
  <div className="h-3 bg-white/[0.05] rounded w-3/4 mb-2"></div>
  <div className="h-3 bg-white/[0.05] rounded w-1/2"></div>
</div>
```

### 3. Page Loading
Full page loading state.

```tsx
<div className="flex items-center justify-center py-20">
  <div className="flex items-center gap-3 text-zinc-500">
    <div className="w-5 h-5 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
    <span>Loading tasks...</span>
  </div>
</div>
```

---

## Navigation Patterns

### 1. Active Navigation Link
Current page indicator in nav.

```tsx
<Link 
  href={href} 
  className={`group flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all duration-200 ${
    isActive 
      ? "bg-indigo-500/15 text-indigo-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]" 
      : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03]"
  }`}
>
  {icon && <span className="transition-transform group-hover:scale-110">{icon}</span>}
  <span>{label}</span>
</Link>
```

**Active State:**
- Background: `bg-indigo-500/15`
- Text: `text-indigo-300`
- Inner shadow for depth: `shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]`

---

### 2. Back Link
Return navigation.

```tsx
<Link 
  href="/tasks" 
  className="inline-flex items-center gap-1 text-zinc-400 hover:text-zinc-300 transition-colors text-sm font-medium"
>
  ← Back to Tasks
</Link>
```

---

### 3. Breadcrumb
Hierarchy navigation.

```tsx
<nav className="flex items-center gap-2 text-sm">
  <Link href="/" className="text-zinc-500 hover:text-zinc-300">Home</Link>
  <span className="text-zinc-600">/</span>
  <Link href="/tasks" className="text-zinc-500 hover:text-zinc-300">Tasks</Link>
  <span className="text-zinc-600">/</span>
  <span className="text-zinc-300">Task Name</span>
</nav>
```

---

## Form Patterns

### 1. Form Group
Label + input pairing.

```tsx
<div className="space-y-2">
  <label className="block text-sm font-medium text-zinc-400">
    Label Text <span className="text-indigo-400">*</span>
  </label>
  <input className="...input styles..." />
  <p className="text-xs text-zinc-500">Helper text</p>
</div>
```

**Required Indicator:**
- Use `text-indigo-400` for required asterisk

---

### 2. Form Grid
Side-by-side inputs.

```tsx
<div className="grid gap-4 sm:grid-cols-2">
  <div className="space-y-2">
    <label className="...">Field 1</label>
    <input className="..." />
  </div>
  <div className="space-y-2">
    <label className="...">Field 2</label>
    <input className="..." />
  </div>
</div>
```

---

## List Patterns

### 1. Task List Item
Individual task row.

```tsx
<Link 
  href={`/tasks/${task.id}`} 
  className="group flex items-center gap-4 p-4 hover:bg-[#1f1f23] transition-colors"
>
  <span className="text-zinc-600">{statusIcon}</span>
  <div className="flex-1 min-w-0">
    <p className="font-medium text-zinc-200 group-hover:text-white transition-colors truncate">
      {task.title}
    </p>
    <div className="flex items-center gap-2 mt-1">
      <span className="text-xs text-zinc-500">{task.category}</span>
      <span className="text-zinc-600">·</span>
      <span className="text-xs text-zinc-500">{statusLabel}</span>
    </div>
  </div>
  <span className="...priority badge...">{task.priority}</span>
</Link>
```

---

### 2. Divided List
List with separators.

```tsx
<div className="divide-y divide-white/[0.04]">
  {items.map((item) => (
    <div key={item.id} className="...list item...">
      {/* Content */}
    </div>
  ))}
</div>
```

**Divider:**
- Color: `divide-white/[0.04]` (very subtle)

---

## Modal/Dialog Patterns

### 1. Modal Backdrop
Overlay for modals.

```tsx
<div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50">
  <div className="fixed inset-0 flex items-center justify-center p-4">
    <div className="rounded-xl bg-[#18181b] border border-white/[0.06] shadow-2xl max-w-md w-full p-6">
      {/* Modal content */}
    </div>
  </div>
</div>
```

---

## Toast/Notification Patterns

### 1. Success Toast

```tsx
<div className="fixed bottom-4 right-4 rounded-xl bg-[#18181b] border border-emerald-500/30 shadow-lg p-4 flex items-center gap-3">
  <span className="text-emerald-400">✓</span>
  <span className="text-zinc-200">Task created successfully</span>
</div>
```

### 2. Error Toast

```tsx
<div className="fixed bottom-4 right-4 rounded-xl bg-[#18181b] border border-rose-500/30 shadow-lg p-4 flex items-center gap-3">
  <span className="text-rose-400">✕</span>
  <span className="text-zinc-200">Something went wrong</span>
</div>
```

---

## Avatar Patterns

### 1. Team Member Avatar

```tsx
<div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">
  L
</div>
```

### 2. User Avatar (Initials)

```tsx
<div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-semibold text-sm">
  VS
</div>
```

---

## Quick Reference

### Color Quick Reference
| Element | Class |
|---------|-------|
| Card bg | `bg-[#18181b]` |
| Input bg | `bg-[#0f0f11]` |
| Primary text | `text-zinc-100` |
| Secondary text | `text-zinc-400` |
| Muted text | `text-zinc-500` |
| Border | `border-white/[0.06]` |
| Border hover | `border-white/[0.12]` |

### Spacing Quick Reference
| Element | Class |
|---------|-------|
| Card padding | `p-6` |
| Card header padding | `p-6 border-b border-white/[0.06]` |
| List item padding | `p-4` |
| Section gap | `space-y-6` |
| Inline gap | `gap-2`, `gap-3`, `gap-4` |

### Animation Quick Reference
| Effect | Class |
|--------|-------|
| Fade in | `animate-fade-in` |
| Hover lift | `transition-all duration-200` + `hover:translate-y-[-2px]` |
| Button press | `active:scale-[0.98]` |
| Loading | `animate-spin` |
| Pulse | `animate-pulse` |
