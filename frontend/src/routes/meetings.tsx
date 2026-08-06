import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Avatar, Pill, StatCard, WorkspacePage } from "@/components/workspace-page";
import {
  Calendar,
  Clock,
  CheckSquare,
  Users,
  TrendingUp,
  BarChart3,
  Sparkles,
  Settings,
  Plus,
  Search,
  ChevronDown,
  ChevronRight,
  MoreVertical,
  Upload,
  FileText,
  Video,
  CheckCircle2,
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const TeamsLogo = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="4" width="14" height="14" rx="3" fill="#5457B1" />
    <path d="M6 7H12M9 7V15" stroke="white" strokeWidth="2" strokeLinecap="round" />
    <circle cx="17" cy="9" r="3" fill="#7B83EB" />
    <path d="M12 18C12 15.5 14 14 17 14C20 14 22 15.5 22 18" fill="#7B83EB" />
  </svg>
);

const GoogleMeetLogo = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 7.5L22 4.5V19.5L18 16.5V7.5Z" fill="#EA4335" />
    <path d="M2 6C2 4.9 2.9 4 4 4H16C17.1 4 18 4.9 18 6V18C18 19.1 17.1 20 16 20H4C2.9 20 2 19.1 2 18V6Z" fill="#34A853" />
    <path d="M2 13H18V18C18 19.1 17.1 20 16 20H4C2.9 20 2 19.1 2 18V13Z" fill="#4285F4" />
    <path d="M2 6C2 4.9 2.9 4 4 4H10V13H2V6Z" fill="#FBBC05" />
  </svg>
);

export const Route = createFileRoute("/meetings")({
  component: MeetingsPage,
  head: () => ({
    meta: [
      { title: "Meeting Intelligence — Lara" },
      { name: "description", content: "Capture, analyze, and transform your meetings into actionable insights." },
    ],
  }),
});

// Mock Data
const upcomingMeetings = [
  {
    id: "up-1",
    date: { month: "MAY", day: "20" },
    title: "Project Steering Committee",
    project: "AI Platform Modernization",
    time: "10:00 AM - 11:00 AM",
    platform: "Microsoft Teams",
    attendees: ["John Doe", "Michael Brown", "Sarah Johnson", "Emily Davis", "David Wilson", "Emma Lee"],
  },
  {
    id: "up-2",
    date: { month: "MAY", day: "21" },
    title: "Sprint Planning",
    project: "Mobile App Redesign",
    time: "02:00 PM - 03:00 PM",
    platform: "Google Meet",
    attendees: ["Sarah Johnson", "John Doe", "Emily Davis", "Robert Smith", "Emma Lee"],
  },
  {
    id: "up-3",
    date: { month: "MAY", day: "22" },
    title: "Architecture Review",
    project: "Cloud Migration Program",
    time: "11:00 AM - 12:30 PM",
    platform: "Microsoft Teams",
    attendees: ["Michael Brown", "James Carter", "John Doe", "David Wilson", "Robert Smith", "Emma Lee", "Salil"],
  },
  {
    id: "up-4",
    date: { month: "MAY", day: "23" },
    title: "Risk Review Meeting",
    project: "Cybersecurity Enhancement",
    time: "03:00 PM - 04:00 PM",
    platform: "Google Meet",
    attendees: ["Emily Davis", "James Carter", "Lloyd", "Sarah Johnson", "John Doe"],
  },
  {
    id: "up-5",
    date: { month: "MAY", day: "24" },
    title: "Daily Stand-up",
    project: "AI Platform Modernization",
    time: "09:30 AM - 10:00 AM",
    platform: "Microsoft Teams",
    attendees: ["John Doe", "Michael Brown", "Sarah Johnson"],
  },
];

const recentMeetings = [
  {
    id: "rec-1",
    title: "Architecture Review",
    date: "May 18, 2025",
    time: "1:15 PM",
    platform: "Teams",
    duration: "60m",
    status: "Analyzed",
  },
  {
    id: "rec-2",
    title: "Sprint Planning",
    date: "May 17, 2025",
    time: "10:00 AM",
    platform: "Meet",
    duration: "45m",
    status: "Analyzed",
  },
  {
    id: "rec-3",
    title: "Project Kickoff",
    date: "May 16, 2025",
    time: "11:00 AM",
    platform: "Teams",
    duration: "90m",
    status: "Analyzed",
  },
  {
    id: "rec-4",
    title: "Budget Review",
    date: "May 15, 2025",
    time: "02:00 PM",
    platform: "Teams",
    duration: "50m",
    status: "Analyzed",
  },
  {
    id: "rec-5",
    title: "Client Sync",
    date: "May 14, 2025",
    time: "03:30 PM",
    platform: "Meet",
    duration: "30m",
    status: "Analyzed",
  },
];

const aiInsights = [
  {
    id: "ins-1",
    text: "Meeting load is high this week",
    subtext: "You have 12 meetings this week, 20% higher than your average.",
    tone: "info" as const,
  },
  {
    id: "ins-2",
    text: "Action items are on track",
    subtext: "78% of action items are on track.",
    tone: "amber" as const,
  },
  {
    id: "ins-3",
    text: "Key decision trend",
    subtext: "Most decisions are related to Architecture & Planning.",
    tone: "teal" as const,
  },
  {
    id: "ins-4",
    text: "Risk attention needed",
    subtext: "3 high-priority risks were discussed in the last 5 meetings.",
    tone: "rose" as const,
  },
];

const topTopicsData = [
  { name: "Project Planning", value: 36, percentage: 28, color: "oklch(0.68 0.14 220)" },
  { name: "Risk & Issues", value: 31, percentage: 24, color: "oklch(0.65 0.20 20)" },
  { name: "Architecture", value: 23, percentage: 18, color: "oklch(0.72 0.16 142)" },
  { name: "Dependencies", value: 19, percentage: 15, color: "oklch(0.70 0.14 275)" },
  { name: "Budget & Cost", value: 13, percentage: 10, color: "oklch(0.82 0.15 75)" },
  { name: "Other", value: 6, percentage: 5, color: "oklch(0.78 0.12 210)" },
];

function MeetingsPage() {
  const [searchVal, setSearchVal] = useState("");
  const [meetingStates, setMeetingStates] = useState<Record<string, 'recording' | 'bot_sent'>>({});
  const [hoveredTopic, setHoveredTopic] = useState<string | null>(null);
  const [focusedStatus, setFocusedStatus] = useState<string | null>(null);
  const [sentimentValue, setSentimentValue] = useState(82);

  return (
    <WorkspacePage
      activeLabel="Meeting Intelligence"
      title="Meeting Intelligence"
      subtitle="Capture, analyze, and transform your meetings into actionable insights."
      actions={
        <div className="flex items-center gap-3">
          {/* Search meetings input */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 h-3.75 w-3.75 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search meetings, people, topics..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="h-9 w-64 rounded-lg border border-border bg-card/60 pl-9 pr-8 text-xs text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition"
            />
            <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-border bg-muted px-1.5 py-0.25 text-[9px] font-medium text-muted-foreground">
              ⌘K
            </kbd>
          </div>

          <button className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition cursor-pointer">
            <Settings className="h-3.5 w-3.5 text-muted-foreground" />
            Meeting Settings
          </button>
          
          <button className="flex items-center gap-1.5 rounded-lg bg-primary text-black px-3.5 py-2 text-xs font-bold hover:bg-primary/95 transition cursor-pointer shadow-[0_0_12px_rgba(255,197,36,0.25)]">
            <Plus className="h-4 w-4" strokeWidth={2.5} />
            New Meeting
            <ChevronDown className="h-3.5 w-3.5 ml-0.5 opacity-80" />
          </button>
        </div>
      }
    >
      {/* CAPTURE ZONE BANNER */}
      <div className="mt-5">
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
          Choose how to capture this meeting
        </h4>
        <div className="grid gap-4 md:grid-cols-3">
          {/* Record with Lara AI */}
          <div className="relative rounded-2xl border border-white/[0.08] dark:border-white/[0.08] bg-card p-5 shadow-sm hover:border-primary/20 transition flex flex-col justify-between min-h-[170px] overflow-hidden light:bg-card light:border-black/[0.08] light:shadow-sm">
            <div className="absolute top-0 right-0 h-24 w-24 bg-primary/[0.03] rounded-bl-full pointer-events-none" />
            <div>
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                  <Video className="h-5 w-5 text-primary" />
                </div>
                <span className="inline-flex items-center rounded-full bg-purple-500/10 px-2 py-0.5 text-[9px] font-bold text-purple-400 border border-purple-500/20 uppercase tracking-wide">
                  Live
                </span>
              </div>
              <h3 className="text-xs font-bold text-foreground mt-3">Record with AI Bot</h3>
              <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">
                Join Teams or Google Meet and let Lara AI record, transcribe and analyze the meeting automatically.
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-foreground font-medium flex items-center gap-1.5 bg-white/5 px-2 py-0.75 rounded border border-white/5 shadow-sm">
                  <TeamsLogo className="h-3.5 w-3.5" /> Teams
                </span>
                <span className="text-[10px] text-foreground font-medium flex items-center gap-1.5 bg-white/5 px-2 py-0.75 rounded border border-white/5 shadow-sm">
                  <GoogleMeetLogo className="h-3.5 w-3.5" /> Meet
                </span>
              </div>
              <button className="rounded-lg bg-primary text-black px-3.5 py-1.5 text-[11px] font-bold hover:bg-primary/95 transition cursor-pointer">
                Connect & Record
              </button>
            </div>
          </div>

          {/* AI Assisted Notes */}
          <div className="relative rounded-2xl border border-white/[0.08] dark:border-white/[0.08] bg-card p-5 shadow-sm hover:border-emerald-500/20 transition flex flex-col justify-between min-h-[170px] light:bg-card light:border-black/[0.08] light:shadow-sm">
            <div>
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <FileText className="h-5 w-5 text-emerald-500" />
                </div>
                <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-bold text-emerald-400 border border-emerald-500/20 uppercase tracking-wide">
                  New
                </span>
              </div>
              <h3 className="text-xs font-bold text-foreground mt-3">AI Assisted Notes</h3>
              <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">
                Can't record? Paste your notes or upload a file and let AI generate structured meeting minutes.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-2 border-t border-white/5 pt-3.5">
              <button className="flex-1 rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11px] font-semibold text-foreground hover:bg-secondary transition cursor-pointer text-center">
                Paste Notes
              </button>
              <button className="flex-1 rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11px] font-semibold text-foreground hover:bg-secondary transition cursor-pointer text-center flex items-center justify-center gap-1">
                <Upload className="h-3 w-3" /> Upload
              </button>
              <button className="rounded-lg bg-emerald-500 text-black px-3 py-1.5 text-[11px] font-bold hover:bg-emerald-600 transition cursor-pointer">
                Create with AI
              </button>
            </div>
          </div>

          {/* How it works */}
          <div className="rounded-2xl border border-white/[0.08] dark:border-white/[0.08] bg-card p-5 shadow-sm transition flex flex-col justify-between min-h-[170px] light:bg-card light:border-black/[0.08] light:shadow-sm">
            <div>
              <h3 className="text-xs font-bold text-foreground">How it works</h3>
              <ul className="mt-2.5 space-y-1.5 text-[11px] text-muted-foreground list-decimal pl-4 leading-relaxed">
                <li>Capture meeting (Record or Notes)</li>
                <li>AI analyzes and extracts insights</li>
                <li>Lara updates knowledge graph</li>
                <li>Actions & decisions flow to projects</li>
              </ul>
            </div>
            <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between">
              <button className="text-[11px] font-bold text-primary hover:underline flex items-center gap-0.5 cursor-pointer">
                Learn more <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* STATS PANEL */}
      <section className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        <StatCard label="Total Meetings" value="42" trend="▲ 18% vs last week" Icon={Calendar} />
        <StatCard label="Total Duration" value="28h 45m" trend="▲ 12% vs last week" Icon={Clock} />
        <StatCard label="Action Items" value="128" trend="▲ 22% vs last week" Icon={CheckSquare} />
        <StatCard label="Decisions Made" value="36" trend="▲ 15% vs last week" Icon={Sparkles} />
        <StatCard label="Participants" value="87" trend="▲ 10% vs last week" Icon={Users} />
        <StatCard label="Avg. Attendance" value="92%" trend="▲ 5% vs last week" Icon={TrendingUp} />
      </section>

      {/* MAIN CONTENT GRID */}
      <section className="mt-6 grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        
        {/* LEFT COLUMN: Meetings Feeds */}
        <div className="space-y-4">
          
          {/* Upcoming Meetings */}
          <article className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card p-5 flex flex-col light:border-black/[0.08] light:bg-white light:shadow-sm">
            <div className="flex items-center justify-between mb-4.5">
              <h2 className="text-sm font-bold text-foreground">Upcoming Meetings</h2>
              <button className="text-xs text-primary hover:underline font-semibold cursor-pointer">
                View calendar
              </button>
            </div>

            <ul className="space-y-3.5">
              {upcomingMeetings.map((m) => {
                const activeState = meetingStates[m.id];
                return (
                  <li
                    key={m.id}
                    className="flex items-start gap-4 p-3 rounded-xl border border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/[0.08] transition light:border-black/[0.04] light:bg-black/[0.01] light:hover:bg-black/[0.03]"
                  >
                    {/* Date badge */}
                    <div className="flex flex-col items-center justify-center h-12 w-12 rounded-lg bg-secondary/80 border border-border text-center shrink-0">
                      <span className="text-[8px] font-bold tracking-wider text-muted-foreground uppercase">{m.date.month}</span>
                      <span className="text-lg font-extrabold text-foreground leading-none mt-0.5">{m.date.day}</span>
                    </div>

                    {/* Details */}
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-bold text-foreground truncate">{m.title}</h4>
                      <p className="text-[11px] text-muted-foreground truncate mt-0.5">{m.project}</p>
                      <div className="flex items-center gap-1.5 mt-1.5 text-[10px] text-muted-foreground font-medium">
                        <Clock className="h-3 w-3" />
                        <span>{m.time}</span>
                        <span>·</span>
                        <span className="bg-white/5 px-2 py-0.5 rounded border border-white/5 text-[9px] font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5 shadow-sm">
                          {m.platform.includes("Teams") ? <TeamsLogo className="h-3 w-3" /> : <GoogleMeetLogo className="h-3 w-3" />}
                          {m.platform}
                        </span>
                      </div>
                    </div>

                    {/* Attendees & Actions */}
                    <div className="flex items-center gap-4 shrink-0">
                      {/* Avatars group */}
                      <div className="flex -space-x-1.5 overflow-hidden">
                        {m.attendees.slice(0, 3).map((a) => (
                          <Avatar key={a} name={a} size="sm" />
                        ))}
                        {m.attendees.length > 3 && (
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-[9px] font-bold text-muted-foreground border border-border">
                            +{m.attendees.length - 3}
                          </span>
                        )}
                      </div>

                      {/* Quick action buttons */}
                      <div className="flex items-center gap-1.5">
                        {activeState === "recording" ? (
                          <span className="inline-flex h-7 items-center gap-1 rounded-md border border-rose-500/30 bg-rose-500/10 px-2 text-[9.5px] font-bold text-rose-500 animate-pulse">
                            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                            Recording with AI Bot
                          </span>
                        ) : activeState === "bot_sent" ? (
                          <span className="inline-flex h-7 items-center gap-1 rounded-md border border-purple-500/30 bg-purple-500/10 px-2 text-[9.5px] font-bold text-purple-400 animate-pulse">
                            <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
                            AI Bot Active
                          </span>
                        ) : (
                          <>
                            <button
                              onClick={() => setMeetingStates(prev => ({ ...prev, [m.id]: "recording" }))}
                              className="h-7 rounded-md border border-primary/20 bg-primary/5 px-2.5 text-[10px] font-bold text-primary hover:bg-primary hover:text-black transition cursor-pointer"
                            >
                              Record
                            </button>
                            <button
                              onClick={() => setMeetingStates(prev => ({ ...prev, [m.id]: "bot_sent" }))}
                              className="h-7 rounded-md border border-border bg-card px-2.5 text-[10px] font-bold text-foreground hover:bg-secondary transition cursor-pointer"
                            >
                              Send AI Bot
                            </button>
                          </>
                        )}
                        <button className="p-1.5 rounded-md hover:bg-white/5 text-muted-foreground hover:text-foreground cursor-pointer">
                          <MoreVertical className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <button className="mt-4 w-full flex items-center justify-center gap-1 text-[11px] font-bold text-muted-foreground hover:text-foreground transition py-1">
              View all meetings <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </article>

          {/* Recent Meetings */}
          <article className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card p-5 flex flex-col light:border-black/[0.08] light:bg-white light:shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-foreground">Recent Meetings</h2>
              <button className="text-xs text-primary hover:underline font-semibold cursor-pointer">
                View all
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    <th className="pb-2.5 font-semibold">Meeting</th>
                    <th className="pb-2.5 font-semibold">Date & Time</th>
                    <th className="pb-2.5 font-semibold">Platform</th>
                    <th className="pb-2.5 font-semibold text-center">Duration</th>
                    <th className="pb-2.5 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {recentMeetings.map((m) => (
                    <tr key={m.id} className="hover:bg-white/[0.02] transition">
                      <td className="py-3 font-semibold text-foreground">{m.title}</td>
                      <td className="py-3 text-muted-foreground font-medium">
                        {m.date} <span className="opacity-60 font-normal">· {m.time}</span>
                      </td>
                      <td className="py-3">
                        <span className="bg-white/5 px-2 py-0.5 rounded border border-white/5 text-[9px] font-bold uppercase text-foreground flex items-center gap-1.5 w-fit shadow-sm">
                          {m.platform.includes("Teams") ? <TeamsLogo className="h-3 w-3" /> : <GoogleMeetLogo className="h-3 w-3" />}
                          {m.platform}
                        </span>
                      </td>
                      <td className="py-3 text-center text-muted-foreground font-semibold">{m.duration}</td>
                      <td className="py-3 text-right">
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-500/10 px-2 py-0.5 text-[9px] font-bold text-emerald-400 border border-emerald-500/20 uppercase tracking-wide">
                          <CheckCircle2 className="h-2.5 w-2.5" />
                          {m.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button className="mt-4 w-full flex items-center justify-center gap-1 text-[11px] font-bold text-muted-foreground hover:text-foreground transition py-1">
              View all meetings <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </article>
        </div>

        {/* RIGHT COLUMN: AI Insights & Quick Actions & Sources */}
        <div className="space-y-4">
          
          {/* AI Insights */}
          <article className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card p-5 flex flex-col light:border-black/[0.08] light:bg-white light:shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-foreground">AI Insights</h2>
              <button className="text-xs text-primary hover:underline font-semibold cursor-pointer">
                View all
              </button>
            </div>

            <ul className="space-y-3">
              {aiInsights.map((i) => {
                const map = {
                  info: "bg-blue-500/10 border-blue-500/20 text-blue-400",
                  amber: "bg-amber-500/10 border-amber-500/20 text-amber-400",
                  teal: "bg-teal-500/10 border-teal-500/20 text-teal-400",
                  rose: "bg-rose-500/10 border-rose-500/20 text-rose-400",
                };
                return (
                  <li
                    key={i.id}
                    className={`p-3.5 rounded-xl border flex items-start gap-3.5 ${map[i.tone]}`}
                  >
                    <Sparkles className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-foreground leading-tight">{i.text}</h4>
                      <p className="text-[10px] text-muted-foreground mt-1 leading-relaxed">
                        {i.subtext}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </article>

          {/* Quick Actions */}
          <article className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card p-5 flex flex-col light:border-black/[0.08] light:bg-white light:shadow-sm">
            <h2 className="text-sm font-bold text-foreground mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-2.5">
              <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-border bg-card/60 hover:bg-secondary transition cursor-pointer text-center">
                <Search className="h-5 w-5 text-muted-foreground mb-1.5" />
                <span className="text-[11px] font-bold text-foreground">Search Meetings</span>
              </button>
              <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-border bg-card/60 hover:bg-secondary transition cursor-pointer text-center">
                <Sparkles className="h-5 w-5 text-primary mb-1.5" />
                <span className="text-[11px] font-bold text-foreground">Ask Lara AI</span>
              </button>
              <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-border bg-card/60 hover:bg-secondary transition cursor-pointer text-center">
                <FileText className="h-5 w-5 text-muted-foreground mb-1.5" />
                <span className="text-[11px] font-bold text-foreground">Meeting Templates</span>
              </button>
              <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-border bg-card/60 hover:bg-secondary transition cursor-pointer text-center">
                <BarChart3 className="h-5 w-5 text-muted-foreground mb-1.5" />
                <span className="text-[11px] font-bold text-foreground">Reports</span>
              </button>
            </div>
          </article>

          {/* Connected Sources */}
          <article className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card p-5 flex flex-col light:border-black/[0.08] light:bg-white light:shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-foreground">Connected Sources</h2>
              <button className="text-xs text-primary hover:underline font-semibold cursor-pointer">
                Manage
              </button>
            </div>

            <div className="space-y-3.5">
              <div className="flex items-center justify-between p-3 rounded-xl border border-border bg-card/45 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <TeamsLogo className="h-6.5 w-6.5" />
                  <span className="text-xs font-bold text-foreground">Microsoft Teams</span>
                </div>
                <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-bold text-emerald-400 border border-emerald-500/20 uppercase tracking-wide">
                  Connected
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl border border-border bg-card/45 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <GoogleMeetLogo className="h-6.5 w-6.5" />
                  <span className="text-xs font-bold text-foreground">Google Meet</span>
                </div>
                <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-bold text-emerald-400 border border-emerald-500/20 uppercase tracking-wide">
                  Connected
                </span>
              </div>
            </div>

            <button className="mt-4 w-full flex items-center justify-center gap-1.5 rounded-lg border border-dashed border-border bg-card py-2.5 text-xs font-bold text-muted-foreground hover:text-foreground transition cursor-pointer">
              + Connect More Sources
            </button>
          </article>
        </div>
      </section>

      {/* BOTTOM ANALYTICS ROW */}
      <section className="mt-6 grid gap-4 md:grid-cols-3">
        {/* Top Topics (Pie Chart) */}
        <article className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card p-5 flex flex-col light:border-black/[0.08] light:bg-white light:shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-foreground">Top Topics</h2>
            <button className="text-xs text-primary hover:underline font-semibold cursor-pointer">
              View all
            </button>
          </div>

          <div className="flex items-center gap-4 flex-1">
            {/* Left donut chart */}
            <div className="h-32 w-32 shrink-0 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={topTopicsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={36}
                    outerRadius={56}
                    paddingAngle={3}
                    dataKey="value"
                    onMouseEnter={(e) => {
                      if (e && e.name) setHoveredTopic(e.name);
                    }}
                    onMouseLeave={() => setHoveredTopic(null)}
                  >
                    {topTopicsData.map((entry, index) => {
                      const active = hoveredTopic === entry.name;
                      return (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.color}
                          style={{
                            filter: active ? "brightness(1.15) drop-shadow(0px 0px 4px rgba(255,255,255,0.1))" : "none",
                            transition: "all 0.2s ease-in-out",
                            cursor: "pointer",
                          }}
                        />
                      );
                    })}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              {/* Central text overlay */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center text-center pointer-events-none w-20">
                {hoveredTopic ? (
                  <>
                    <span className="text-[9px] font-bold text-primary uppercase tracking-wider truncate max-w-full">
                      {hoveredTopic.split(" ")[0]}
                    </span>
                    <span className="text-sm font-extrabold text-foreground mt-0.5 leading-none">
                      {topTopicsData.find((t) => t.name === hoveredTopic)?.value}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-2xl font-extrabold text-foreground leading-none">128</span>
                    <span className="text-[8px] text-muted-foreground font-semibold uppercase tracking-wider mt-0.5">Mentions</span>
                  </>
                )}
              </div>
            </div>

            {/* Right legends list */}
            <ul className="flex-1 space-y-1.5 text-[10px]">
              {topTopicsData.map((d) => {
                const active = hoveredTopic === d.name;
                return (
                  <li
                    key={d.name}
                    onMouseEnter={() => setHoveredTopic(d.name)}
                    onMouseLeave={() => setHoveredTopic(null)}
                    className={`flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      hoveredTopic && !active ? "opacity-35" : "opacity-100 font-medium"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 truncate">
                      <span
                        className="h-2 w-2 rounded-full shrink-0 transition-transform duration-200"
                        style={{ backgroundColor: d.color, transform: active ? "scale(1.25)" : "scale(1)" }}
                      />
                      <span className={`truncate ${active ? "text-foreground font-bold" : "text-muted-foreground"}`}>{d.name}</span>
                    </div>
                    <span className={`shrink-0 ${active ? "text-primary font-extrabold" : "text-foreground font-bold"}`}>
                      {d.percentage}% ({d.value})
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </article>

        {/* Action Items Overview */}
        <article className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card p-5 flex flex-col light:border-black/[0.08] light:bg-white light:shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-foreground">Action Items Overview</h2>
            <button className="text-xs text-primary hover:underline font-semibold cursor-pointer">
              View all
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-between">
            {/* Total count */}
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-foreground">128</span>
              <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">Total Actions</span>
            </div>

            {/* Breakdown progress rows */}
            <div className="space-y-2.5 mt-3">
              {/* Completed */}
              <div
                onMouseEnter={() => setFocusedStatus("Completed")}
                onMouseLeave={() => setFocusedStatus(null)}
                className={`space-y-1 transition-all duration-200 cursor-pointer ${
                  focusedStatus && focusedStatus !== "Completed" ? "opacity-30 scale-[0.98]" : "scale-100"
                }`}
              >
                <div className="flex items-center justify-between text-[10px]">
                  <span className={`font-bold ${focusedStatus === "Completed" ? "text-foreground" : "text-muted-foreground"}`}>Completed</span>
                  <span className="text-emerald-500 font-extrabold">72 (56%)</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: "56%" }} />
                </div>
              </div>

              {/* In Progress */}
              <div
                onMouseEnter={() => setFocusedStatus("In Progress")}
                onMouseLeave={() => setFocusedStatus(null)}
                className={`space-y-1 transition-all duration-200 cursor-pointer ${
                  focusedStatus && focusedStatus !== "In Progress" ? "opacity-30 scale-[0.98]" : "scale-100"
                }`}
              >
                <div className="flex items-center justify-between text-[10px]">
                  <span className={`font-bold ${focusedStatus === "In Progress" ? "text-foreground" : "text-muted-foreground"}`}>In Progress</span>
                  <span className="text-amber-500 font-extrabold">38 (30%)</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: "30%" }} />
                </div>
              </div>

              {/* Overdue */}
              <div
                onMouseEnter={() => setFocusedStatus("Overdue")}
                onMouseLeave={() => setFocusedStatus(null)}
                className={`space-y-1 transition-all duration-200 cursor-pointer ${
                  focusedStatus && focusedStatus !== "Overdue" ? "opacity-30 scale-[0.98]" : "scale-100"
                }`}
              >
                <div className="flex items-center justify-between text-[10px]">
                  <span className={`font-bold ${focusedStatus === "Overdue" ? "text-foreground" : "text-muted-foreground"}`}>Overdue</span>
                  <span className="text-rose-500 font-extrabold">18 (14%)</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full" style={{ width: "14%" }} />
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Meeting Sentiment */}
        <article className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card p-5 flex flex-col light:border-black/[0.08] light:bg-white light:shadow-sm">
          <div className="flex items-center justify-between mb-4.5">
            <h2 className="text-sm font-bold text-foreground">Meeting Sentiment</h2>
            <button className="text-xs text-primary hover:underline font-semibold cursor-pointer">
              View all
            </button>
          </div>

          <div className="flex-1 flex flex-col items-center justify-between">
            {/* Sentiment display */}
            <div className="text-center mt-1">
              <span className="text-3xl font-extrabold text-foreground transition-all duration-300">
                {sentimentValue}%
              </span>
              <span className={`text-xs font-bold block mt-0.5 transition-all duration-300 ${
                sentimentValue >= 75 ? "text-emerald-500" :
                sentimentValue >= 45 ? "text-amber-500" :
                "text-rose-500"
              }`}>
                {sentimentValue >= 75 ? "Positive" : sentimentValue >= 45 ? "Neutral" : "Negative"}{" "}
                <span className="text-[10px] font-medium text-muted-foreground">
                  · ▲ {sentimentValue - 74}% vs last month
                </span>
              </span>
            </div>

            {/* Semicircular indicator needle bar */}
            <div className="w-full mt-4">
              <div
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = e.clientX - rect.left;
                  const val = Math.max(0, Math.min(100, Math.round((x / rect.width) * 100)));
                  setSentimentValue(val);
                }}
                className="h-2 w-full rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-500 relative cursor-pointer group"
              >
                {/* Needle point representing sentimentValue */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 -ml-1.75 h-3.5 w-3.5 rounded-full bg-foreground border-2 border-card shadow-md flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ left: `${sentimentValue}%` }}
                >
                  <div className="h-1 w-1 rounded-full bg-primary" />
                </div>
              </div>
              <div className="flex justify-between text-[9px] text-muted-foreground font-semibold uppercase mt-1.5">
                <span>Negative</span>
                <span>Neutral</span>
                <span>Positive</span>
              </div>
            </div>
          </div>
        </article>
      </section>
    </WorkspacePage>
  );
}
