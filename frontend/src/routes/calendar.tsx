import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { WorkspacePage } from "@/components/workspace-page";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Plus,
  MoreHorizontal,
  Filter,
  Building2,
  Flag,
  Users,
  AlertTriangle,
  BookOpen,
  Calendar as CalendarIcon,
  Clock,
  RefreshCw,
  X,
} from "lucide-react";

export const Route = createFileRoute("/calendar")({
  component: CalendarPage,
  head: () => ({
    meta: [
      { title: "Calendar — Lara" },
      {
        name: "description",
        content: "View all your meetings, milestones, deadlines, and important events.",
      },
    ],
  }),
});

// ─────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────
type CalendarCategory = {
  id: string;
  label: string;
  color: string; // tailwind bg
  ring: string; // tailwind border/ring
  soft: string; // soft bg for events
  softText: string; // text color for events
  softBorder: string; // left border for events
};

const calendarCategories: CalendarCategory[] = [
  {
    id: "mine",
    label: "My Calendar",
    color: "bg-info",
    ring: "border-info",
    soft: "bg-info/15",
    softText: "text-info",
    softBorder: "border-l-info",
  },
  {
    id: "milestones",
    label: "Project Milestones",
    color: "bg-amber-500",
    ring: "border-amber-500",
    soft: "bg-amber-500/15",
    softText: "text-amber-500",
    softBorder: "border-l-amber-500",
  },
  {
    id: "team",
    label: "Team Meetings",
    color: "bg-emerald-500",
    ring: "border-emerald-500",
    soft: "bg-emerald-500/15",
    softText: "text-emerald-500",
    softBorder: "border-l-emerald-500",
  },
  {
    id: "deadlines",
    label: "Deadlines",
    color: "bg-rose-500",
    ring: "border-rose-500",
    soft: "bg-rose-500/15",
    softText: "text-rose-500",
    softBorder: "border-l-rose-500",
  },
  {
    id: "workshops",
    label: "Workshops",
    color: "bg-purple-500",
    ring: "border-purple-500",
    soft: "bg-purple-500/15",
    softText: "text-purple-500",
    softBorder: "border-l-purple-500",
  },
  {
    id: "holidays",
    label: "Holidays",
    color: "bg-slate-400",
    ring: "border-slate-400",
    soft: "bg-slate-400/15",
    softText: "text-slate-300",
    softBorder: "border-l-slate-400",
  },
];

type Event = {
  id: string;
  title: string;
  project?: string;
  categoryId: string;
  day: number; // 0=Sun ... 6=Sat (relative to week)
  allDay?: boolean;
  start?: number; // hour (24h)
  end?: number; // hour (24h)
  timeLabel?: string;
  recurring?: boolean;
};

const weekEvents: Event[] = [
  // All-day events
  { id: "e1", title: "Design Handoff", project: "Project Beta", categoryId: "milestones", day: 1, allDay: true },
  { id: "e2", title: "PRD Submission", project: "Project Alpha", categoryId: "deadlines", day: 3, allDay: true },
  { id: "e3", title: "Release 1.0 Go-Live", project: "Project Gamma", categoryId: "milestones", day: 4, allDay: true },

  // Daily stand-ups Mon-Fri
  { id: "e4", title: "Daily Stand-up", categoryId: "team", day: 1, start: 9, end: 9.5, timeLabel: "9:00 – 9:30 AM", recurring: true },
  { id: "e5", title: "Daily Stand-up", categoryId: "team", day: 2, start: 9, end: 9.5, timeLabel: "9:00 – 9:30 AM", recurring: true },
  { id: "e6", title: "Daily Stand-up", categoryId: "team", day: 3, start: 9, end: 9.5, timeLabel: "9:00 – 9:30 AM", recurring: true },
  { id: "e7", title: "Daily Stand-up", categoryId: "team", day: 4, start: 9, end: 9.5, timeLabel: "9:00 – 9:30 AM", recurring: true },
  { id: "e8", title: "Daily Stand-up", categoryId: "team", day: 5, start: 9, end: 9.5, timeLabel: "9:00 – 9:30 AM", recurring: true },

  // Mid-morning meetings
  { id: "e9", title: "Sprint 8 Planning", project: "Project Beta", categoryId: "mine", day: 1, start: 10, end: 11.5, timeLabel: "10:00 – 11:30 AM" },
  { id: "e10", title: "UI/UX Review", project: "Project Beta", categoryId: "milestones", day: 2, start: 10, end: 11, timeLabel: "10:00 – 11:00 AM" },
  { id: "e11", title: "Technical Sync", project: "Project Gamma", categoryId: "team", day: 3, start: 10, end: 11, timeLabel: "10:00 – 11:00 AM" },

  // Late morning
  { id: "e12", title: "Requirement Refinement", project: "Project Alpha", categoryId: "workshops", day: 4, start: 11, end: 12.5, timeLabel: "11:00 AM – 12:30 PM" },
  { id: "e13", title: "Backend Sync", project: "Project Beta", categoryId: "team", day: 5, start: 11, end: 12, timeLabel: "11:00 AM – 12:00 PM" },

  // Noon
  { id: "e14", title: "Architecture Review", project: "Project Alpha", categoryId: "mine", day: 0, start: 12, end: 13, timeLabel: "11:00 AM – 12:00 PM" },

  // Afternoon
  { id: "e15", title: "Data Migration Discussion", project: "Project Gamma", categoryId: "deadlines", day: 1, start: 13, end: 14, timeLabel: "1:00 – 2:00 PM" },
  { id: "e16", title: "Testing Review", project: "Project Beta", categoryId: "deadlines", day: 2, start: 13, end: 14, timeLabel: "1:00 – 2:00 PM" },
  { id: "e17", title: "Team Training (DevOps)", categoryId: "mine", day: 3, start: 13, end: 15, timeLabel: "1:00 – 3:00 PM" },
  { id: "e18", title: "Risk Review", project: "Project Alpha", categoryId: "deadlines", day: 5, start: 13, end: 14, timeLabel: "1:00 – 2:00 PM" },
  { id: "e19", title: "Client Sync – Acme Corp", project: "Project Gamma", categoryId: "mine", day: 2, start: 14, end: 15, timeLabel: "2:00 – 3:00 PM" },

  // Late afternoon
  { id: "e20", title: "Stakeholder Update", project: "Project Alpha", categoryId: "workshops", day: 1, start: 16, end: 17, timeLabel: "4:00 – 5:00 PM" },
  { id: "e21", title: "Product Demo", project: "Project Gamma", categoryId: "milestones", day: 3, start: 16, end: 17.5, timeLabel: "4:00 – 5:30 PM" },
  { id: "e22", title: "Retrospective", project: "Project Beta", categoryId: "team", day: 5, start: 16, end: 17, timeLabel: "4:00 – 5:00 PM" },
];

const upcomingEvents = [
  {
    title: "Architecture Review",
    project: "Project Alpha",
    when: "Today · 11:00 AM – 12:00 PM",
    categoryId: "mine",
    icon: Building2,
  },
  {
    title: "Sprint 8 Planning",
    project: "Project Beta",
    when: "Tomorrow · 10:00 – 11:30 AM",
    categoryId: "milestones",
    icon: Flag,
  },
  {
    title: "Client Sync – Acme Corp",
    project: "Project Gamma",
    when: "May 21, 2025 · 2:00 – 3:00 PM",
    categoryId: "mine",
    icon: Users,
  },
  {
    title: "PRD Submission",
    project: "Project Alpha",
    when: "May 22, 2025 · All Day",
    categoryId: "deadlines",
    icon: AlertTriangle,
  },
];

// ─────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────
const HOUR_HEIGHT = 56; // px per hour
const START_HOUR = 8;
const END_HOUR = 20; // exclusive display range 8AM–7PM

const weekDayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const weekDayShort = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const weekDayNums = [18, 19, 20, 21, 22, 23, 24];
const todayDay = 2; // Tue (May 20 highlighted)

function CalendarPage() {
  const [view, setView] = useState<"Day" | "Week" | "Month">("Week");
  const [enabledCategories, setEnabledCategories] = useState<Record<string, boolean>>({
    mine: true,
    milestones: true,
    team: true,
    deadlines: true,
    workshops: true,
    holidays: false,
  });
  const [selectedMiniDay, setSelectedMiniDay] = useState<number>(20);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [dateRange, setDateRange] = useState("May 18 – May 24, 2025");

  const categoryById = useMemo(
    () => Object.fromEntries(calendarCategories.map((c) => [c.id, c])),
    []
  );

  const visibleEvents = useMemo(
    () => weekEvents.filter((e) => enabledCategories[e.categoryId]),
    [enabledCategories]
  );

  const toggleCategory = (id: string) =>
    setEnabledCategories((prev) => ({ ...prev, [id]: !prev[id] }));

  const hours = useMemo(() => {
    const list: number[] = [];
    for (let h = START_HOUR; h < END_HOUR; h++) list.push(h);
    return list;
  }, []);

  const formatHour = (h: number) => {
    const period = h >= 12 ? "PM" : "AM";
    const display = h === 0 ? 12 : h > 12 ? h - 12 : h;
    return `${display} ${period}`;
  };

  // Mini calendar for May 2025 (starts Sun, offset 4 from Su)
  const miniCalendarDays = useMemo(() => {
    const cells: { day: number; inMonth: boolean }[] = [];
    // Prev month tail: 27, 28, 29, 30 (Apr) — 4 leading cells
    [27, 28, 29, 30].forEach((d) => cells.push({ day: d, inMonth: false }));
    // May 1-31
    for (let d = 1; d <= 31; d++) cells.push({ day: d, inMonth: true });
    return cells;
  }, []);

  return (
    <WorkspacePage
      activeLabel="Calendar"
      title="Calendar"
      subtitle="View all your meetings, milestones, deadlines, and important events."
    >
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/5 bg-white/3 p-3 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <button className="rounded-lg border border-border bg-card px-3.5 py-1.75 text-xs font-semibold text-foreground hover:bg-secondary transition cursor-pointer">
            Today
          </button>
          <div className="flex items-center rounded-lg border border-border bg-card">
            <button className="p-1.5 text-muted-foreground hover:text-foreground transition cursor-pointer">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button className="p-1.5 text-muted-foreground hover:text-foreground transition cursor-pointer border-l border-border">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.75 text-xs font-semibold text-foreground hover:bg-secondary transition cursor-pointer">
                <span>{dateRange}</span>
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-popover border border-border rounded-lg p-1 text-xs min-w-[200px]">
              {[
                "May 11 – May 17, 2025",
                "May 18 – May 24, 2025",
                "May 25 – May 31, 2025",
                "Jun 1 – Jun 7, 2025",
              ].map((r) => (
                <DropdownMenuItem
                  key={r}
                  onClick={() => setDateRange(r)}
                  className="cursor-pointer hover:bg-secondary rounded px-2.5 py-1.5 transition text-foreground"
                >
                  {r}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-2">
          {/* View tabs */}
          <div className="flex items-center rounded-lg border border-border bg-card p-0.5">
            {(["Day", "Week", "Month"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-3 py-1.25 text-xs font-semibold rounded transition cursor-pointer ${
                  view === v
                    ? "bg-primary/15 text-primary shadow-[0_0_10px_rgba(255,197,36,0.15)]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {v}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowFilters((v) => !v)}
            className={`flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.75 text-xs font-semibold transition cursor-pointer ${
              showFilters ? "bg-primary/10 text-primary border-primary/40" : "bg-card text-foreground hover:bg-secondary"
            }`}
          >
            <Filter className="h-3.5 w-3.5" />
            Filters
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-1.5 rounded-lg bg-primary text-black px-3.5 py-1.75 text-xs font-bold hover:bg-primary/95 transition cursor-pointer shadow-[0_0_12px_rgba(255,197,36,0.25)]">
                <Plus className="h-4 w-4" strokeWidth={2.5} />
                New Event
                <ChevronDown className="h-3 w-3 ml-0.5" strokeWidth={2.5} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-popover border border-border rounded-lg p-1 text-xs min-w-[160px]">
              {["Meeting", "Milestone", "Deadline", "Workshop"].map((item) => (
                <DropdownMenuItem
                  key={item}
                  className="cursor-pointer hover:bg-secondary rounded px-2.5 py-1.5 transition text-foreground"
                >
                  {item}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Optional filter row */}
      {showFilters && (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-primary/20 bg-primary/5 p-3 text-xs">
          <span className="text-muted-foreground font-semibold">Quick filters:</span>
          {["All Projects", "Project Alpha", "Project Beta", "Project Gamma", "My Events Only"].map((f, i) => (
            <button
              key={f}
              className={`px-2.5 py-1 rounded-full border transition cursor-pointer ${
                i === 0
                  ? "bg-primary/15 border-primary/40 text-primary font-semibold"
                  : "bg-card border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
          <button
            onClick={() => setShowFilters(false)}
            className="ml-auto text-muted-foreground hover:text-foreground p-1 rounded cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Main content: left panel + week grid */}
      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        {/* Left panel */}
        <div className="space-y-4">
          {/* Mini calendar */}
          <section className="rounded-2xl border border-white/5 bg-card p-4 shadow-sm glass-card">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-bold text-foreground">May 2025</h4>
              <div className="flex items-center gap-0.5">
                <button className="p-1 rounded hover:bg-white/5 text-muted-foreground hover:text-foreground transition cursor-pointer">
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button className="p-1 rounded hover:bg-white/5 text-muted-foreground hover:text-foreground transition cursor-pointer">
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
              {weekDayShort.map((d) => (
                <span key={d} className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground/70 pb-1">
                  {d}
                </span>
              ))}
              {miniCalendarDays.map((cell, idx) => {
                const isSelected = cell.inMonth && cell.day === selectedMiniDay;
                const isToday = cell.inMonth && cell.day === 20;
                return (
                  <button
                    key={idx}
                    onClick={() => cell.inMonth && setSelectedMiniDay(cell.day)}
                    className={`aspect-square flex items-center justify-center text-[11px] font-semibold rounded-lg transition cursor-pointer ${
                      !cell.inMonth
                        ? "text-muted-foreground/40"
                        : isSelected
                        ? "bg-primary text-black shadow-[0_0_10px_rgba(255,197,36,0.4)]"
                        : isToday
                        ? "border border-primary/50 text-primary"
                        : "text-foreground/80 hover:bg-white/5"
                    }`}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Calendars list */}
          <section className="rounded-2xl border border-white/5 bg-card p-4 shadow-sm glass-card">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-bold text-foreground">Calendars</h4>
              <button className="p-1 rounded hover:bg-white/5 text-muted-foreground hover:text-foreground transition cursor-pointer">
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            <ul className="space-y-1.5">
              {calendarCategories.map((cat) => {
                const enabled = enabledCategories[cat.id];
                return (
                  <li key={cat.id} className="group flex items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-white/3 transition">
                    <button
                      onClick={() => toggleCategory(cat.id)}
                      className={`h-3.5 w-3.5 rounded-[4px] border-1.5 flex items-center justify-center transition cursor-pointer ${
                        enabled ? `${cat.color} border-transparent` : "border-muted-foreground/40 bg-transparent"
                      }`}
                      aria-label={`Toggle ${cat.label}`}
                    >
                      {enabled && (
                        <svg className="h-2.5 w-2.5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                    <span className={`flex-1 text-xs font-medium ${enabled ? "text-foreground" : "text-muted-foreground"}`}>
                      {cat.label}
                    </span>
                    <button className="p-0.5 rounded text-muted-foreground/50 opacity-0 group-hover:opacity-100 hover:text-foreground transition cursor-pointer">
                      <MoreHorizontal className="h-3.5 w-3.5" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Upcoming events */}
          <section className="rounded-2xl border border-white/5 bg-card p-4 shadow-sm glass-card">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-bold text-foreground">Upcoming Events</h4>
              <button className="text-[10px] font-bold text-primary hover:underline cursor-pointer">View all</button>
            </div>
            <ul className="space-y-2">
              {upcomingEvents.map((ev, idx) => {
                const Icon = ev.icon;
                const cat = categoryById[ev.categoryId];
                return (
                  <li key={idx} className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-white/3 transition cursor-pointer">
                    <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${cat.soft} ${cat.ring}/40`}>
                      <Icon className={`h-3.5 w-3.5 ${cat.softText}`} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[11px] font-semibold text-foreground leading-tight">{ev.title}</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">{ev.project}</div>
                      <div className="text-[10px] text-muted-foreground/80 mt-0.5">{ev.when}</div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        {/* Week grid */}
        <section className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card overflow-hidden">
          {/* Header row: day columns */}
          <div className="grid grid-cols-[64px_repeat(7,1fr)] border-b border-white/5">
            <div className="flex items-center justify-center py-2 text-[9px] font-bold uppercase tracking-wider text-muted-foreground/70 border-r border-white/5">
              GMT+5:30
            </div>
            {weekDayLabels.map((d, i) => {
              const isToday = i === todayDay;
              return (
                <div
                  key={d}
                  className={`flex flex-col items-center justify-center py-2 border-r border-white/5 last:border-r-0 ${
                    isToday ? "bg-primary/5" : ""
                  }`}
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80">{d}</span>
                  <span
                    className={`mt-0.5 text-base font-bold ${
                      isToday
                        ? "flex h-7 w-7 items-center justify-center rounded-full bg-primary text-black shadow-[0_0_10px_rgba(255,197,36,0.4)]"
                        : "text-foreground"
                    }`}
                  >
                    {weekDayNums[i]}
                  </span>
                </div>
              );
            })}
          </div>

          {/* All-day row */}
          <div className="grid grid-cols-[64px_repeat(7,1fr)] border-b border-white/5 bg-white/2 min-h-[52px]">
            <div className="flex items-center justify-center text-[9px] font-bold uppercase tracking-wider text-muted-foreground/70 border-r border-white/5">
              All-day
            </div>
            {Array.from({ length: 7 }).map((_, dayIdx) => {
              const dayAllDay = visibleEvents.filter((e) => e.allDay && e.day === dayIdx);
              const isToday = dayIdx === todayDay;
              return (
                <div
                  key={dayIdx}
                  className={`border-r border-white/5 last:border-r-0 p-1 space-y-1 ${isToday ? "bg-primary/3" : ""}`}
                >
                  {dayAllDay.map((ev) => {
                    const cat = categoryById[ev.categoryId];
                    return (
                      <button
                        key={ev.id}
                        onClick={() => setSelectedEvent(ev)}
                        className={`w-full text-left px-2 py-1 rounded-md border-l-2 ${cat.soft} ${cat.softBorder} hover:brightness-125 transition cursor-pointer`}
                      >
                        <div className={`text-[10px] font-bold ${cat.softText} truncate leading-tight`}>{ev.title}</div>
                        {ev.project && <div className="text-[9px] text-muted-foreground truncate">{ev.project}</div>}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>

          {/* Time grid */}
          <div className="relative">
            <div className="grid grid-cols-[64px_repeat(7,1fr)]">
              {/* Time labels column */}
              <div className="border-r border-white/5">
                {hours.map((h) => (
                  <div
                    key={h}
                    className="flex items-start justify-center pt-1 text-[9px] font-bold uppercase tracking-wider text-muted-foreground/70"
                    style={{ height: HOUR_HEIGHT }}
                  >
                    {formatHour(h)}
                  </div>
                ))}
              </div>

              {/* Day columns */}
              {Array.from({ length: 7 }).map((_, dayIdx) => {
                const dayEvents = visibleEvents.filter(
                  (e) => !e.allDay && e.day === dayIdx && e.start !== undefined
                );
                const isToday = dayIdx === todayDay;
                return (
                  <div
                    key={dayIdx}
                    className={`relative border-r border-white/5 last:border-r-0 ${isToday ? "bg-primary/[0.03]" : ""}`}
                  >
                    {/* Hour cells */}
                    {hours.map((h) => (
                      <div
                        key={h}
                        className="border-b border-white/5 hover:bg-white/2 transition"
                        style={{ height: HOUR_HEIGHT }}
                      />
                    ))}

                    {/* Events overlay */}
                    {dayEvents.map((ev) => {
                      const cat = categoryById[ev.categoryId];
                      const top = ((ev.start! - START_HOUR) * HOUR_HEIGHT) + 1;
                      const height = ((ev.end ?? ev.start! + 1) - ev.start!) * HOUR_HEIGHT - 2;
                      return (
                        <button
                          key={ev.id}
                          onClick={() => setSelectedEvent(ev)}
                          className={`absolute left-1 right-1 rounded-md border-l-2 ${cat.soft} ${cat.softBorder} px-1.5 py-1 text-left hover:brightness-125 transition cursor-pointer overflow-hidden`}
                          style={{ top, height }}
                        >
                          <div className="flex items-start justify-between gap-1">
                            <div className={`text-[10px] font-bold ${cat.softText} leading-tight line-clamp-2`}>
                              {ev.title}
                            </div>
                            {ev.recurring && <RefreshCw className={`h-2.5 w-2.5 shrink-0 mt-0.5 ${cat.softText} opacity-70`} />}
                          </div>
                          {ev.project && height > 32 && (
                            <div className="text-[9px] text-muted-foreground truncate leading-tight">{ev.project}</div>
                          )}
                          {ev.timeLabel && height > 48 && (
                            <div className="text-[9px] text-muted-foreground/80 truncate leading-tight mt-0.5">
                              {ev.timeLabel}
                            </div>
                          )}
                        </button>
                      );
                    })}

                    {/* "Now" line on today, at ~2:35 PM */}
                    {isToday && (
                      <div
                        className="absolute left-0 right-0 pointer-events-none z-10"
                        style={{ top: (14.583 - START_HOUR) * HOUR_HEIGHT }}
                      >
                        <div className="relative h-0 flex items-center">
                          <div className="h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.7)] -ml-1" />
                          <div className="flex-1 h-[1.5px] bg-rose-500/80" />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Event details modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSelectedEvent(null)}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-card p-6 shadow-2xl backdrop-blur-xl z-10">
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/5 border border-white/10 text-muted-foreground hover:text-white cursor-pointer transition"
            >
              <X className="h-4 w-4" />
            </button>
            {(() => {
              const cat = categoryById[selectedEvent.categoryId];
              return (
                <>
                  <span
                    className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded ${cat.soft} ${cat.softText}`}
                  >
                    {cat.label}
                  </span>
                  <h3 className="font-display text-lg font-bold text-foreground mt-3">
                    {selectedEvent.title}
                  </h3>
                  {selectedEvent.project && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
                      <BookOpen className="h-3.5 w-3.5" />
                      {selectedEvent.project}
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1.5">
                    {selectedEvent.allDay ? (
                      <>
                        <CalendarIcon className="h-3.5 w-3.5" />
                        All Day · May {weekDayNums[selectedEvent.day]}, 2025
                      </>
                    ) : (
                      <>
                        <Clock className="h-3.5 w-3.5" />
                        {selectedEvent.timeLabel} · May {weekDayNums[selectedEvent.day]}, 2025
                      </>
                    )}
                  </div>
                  <div className="mt-6 flex justify-end gap-2">
                    <button
                      onClick={() => setSelectedEvent(null)}
                      className="rounded-lg border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition cursor-pointer"
                    >
                      Close
                    </button>
                    <button className="rounded-lg bg-primary text-black px-4 py-2 text-xs font-bold hover:opacity-95 transition cursor-pointer">
                      Edit Event
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </WorkspacePage>
  );
}
