import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Avatar, Pill, StatCard, WorkspacePage } from "@/components/workspace-page";
import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  Clock4,
  Download,
  Plus,
  Settings,
  Search,
  ChevronDown,
  ChevronRight,
  MoreVertical,
  RotateCw,
  Sparkles,
  Info,
  Calendar,
  FileText,
  UserPlus,
  Sliders,
  Filter,
} from "lucide-react";

export const Route = createFileRoute("/risks-issues")({
  component: RisksIssuesPage,
  head: () => ({
    meta: [
      { title: "Risks & Issues — Lara" },
      { name: "description", content: "Early warning signals, AI risk predictions, and mitigation execution." },
    ],
  }),
});

// Mock Suggested Risks
const suggestedRisks = [
  {
    id: "s-1",
    title: "Azure OpenAI quota exhaustion",
    source: "Meeting",
    confidence: 97,
    impact: 4,
    likelihood: 4,
    score: 16,
    priority: "High",
    because: "Usage is at 92% of monthly quota based on last 7 days trend.",
  },
  {
    id: "s-2",
    title: "Vendor API dependency delay",
    source: "Document",
    confidence: 94,
    impact: 4,
    likelihood: 3,
    score: 12,
    priority: "High",
    because: "Vendor API delivery is delayed as per email and project update.",
  },
  {
    id: "s-3",
    title: "Sprint behind schedule",
    source: "Task",
    confidence: 91,
    impact: 3,
    likelihood: 4,
    score: 12,
    priority: "High",
    because: "Sprint velocity dropped by 35% and 8 tasks are overdue.",
  },
  {
    id: "s-4",
    title: "Resource overallocation",
    source: "Resource",
    confidence: 88,
    impact: 3,
    likelihood: 3,
    score: 9,
    priority: "Medium",
    because: "3 team members allocated to multiple critical tasks.",
  },
  {
    id: "s-5",
    title: "Security review missing",
    source: "Document",
    confidence: 76,
    impact: 3,
    likelihood: 2,
    score: 6,
    priority: "Medium",
    because: "No security review task found in project plan.",
  },
  {
    id: "s-6",
    title: "Budget variance detected",
    source: "Report",
    confidence: 72,
    impact: 3,
    likelihood: 2,
    score: 6,
    priority: "Medium",
    because: "Actual cost is 14% higher than planned budget.",
  },
];

// Mock Accepted Risks & Issues
const acceptedRisks = [
  {
    id: "R-012",
    title: "Third-party API instability",
    type: "Risk",
    project: "Mobile App Redesign",
    owner: "Emily Davis",
    priority: "High",
    score: 15,
    status: "Open",
    trend: "↑ 2",
    trendDir: "up",
    due: "May 28, 2025",
    updated: "2h ago",
  },
  {
    id: "R-011",
    title: "Data migration complexity",
    type: "Risk",
    project: "Cloud Migration Program",
    owner: "Michael Brown",
    priority: "High",
    score: 12,
    status: "In Progress",
    trend: "-",
    trendDir: "stable",
    due: "Jun 05, 2025",
    updated: "5h ago",
  },
  {
    id: "I-045",
    title: "ETL job failing intermittently",
    type: "Issue",
    project: "BI & Reporting Upgrade",
    owner: "David Wilson",
    priority: "Medium",
    score: 8,
    status: "Open",
    trend: "↑ 1",
    trendDir: "up",
    due: "May 22, 2025",
    updated: "1d ago",
  },
  {
    id: "R-010",
    title: "Skill gap in GenAI technologies",
    type: "Risk",
    project: "AI Platform Modernization",
    owner: "Sarah Johnson",
    priority: "Medium",
    score: 6,
    status: "Open",
    trend: "-",
    trendDir: "stable",
    due: "May 30, 2025",
    updated: "1d ago",
  },
  {
    id: "I-044",
    title: "UI misalignment in dashboard",
    type: "Issue",
    project: "Mobile App Redesign",
    owner: "James Carter",
    priority: "Low",
    score: 3,
    status: "In Progress",
    trend: "↓ 1",
    trendDir: "down",
    due: "May 25, 2025",
    updated: "2d ago",
  },
];

function RisksIssuesPage() {
  const [activeTab, setActiveTab] = useState<"AI Suggested" | "Accepted" | "All Issues" | "Closed" | "Heat Map" | "Trends">("AI Suggested");
  const [searchVal, setSearchVal] = useState("");

  const tabs = [
    { name: "AI Suggested", badge: "6", highlight: true },
    { name: "Accepted Risks", count: "18" },
    { name: "All Issues", count: "36" },
    { name: "Closed", count: "22" },
    { name: "Risk Heat Map" },
    { name: "Risk Trends" },
  ];

  return (
    <WorkspacePage
      activeLabel="Risks & Issues"
      title="Risks & Issues"
      subtitle="AI continuously analyzes project data to identify risks and issues."
      actions={
        <div className="flex items-center gap-3">
          {/* Search risks input */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 h-3.75 w-3.75 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search risks, issues, projects..."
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
            Risk Settings
          </button>
          
          <button className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition cursor-pointer">
            <Download className="h-3.5 w-3.5 text-muted-foreground" />
            Export
            <ChevronDown className="h-3.5 w-3.5 ml-0.5 opacity-80" />
          </button>

          <button className="flex items-center gap-1.5 rounded-lg bg-primary text-black px-3.5 py-2 text-xs font-bold hover:bg-primary/95 transition cursor-pointer shadow-[0_0_12px_rgba(255,197,36,0.25)]">
            <Plus className="h-4 w-4" strokeWidth={2.5} />
            Add Risk / Issue
            <ChevronDown className="h-3.5 w-3.5 ml-0.5 opacity-80" />
          </button>
        </div>
      }
    >
      {/* STATS PANEL */}
      <section className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        <StatCard label="Total Risks" value="28" trend="▲ 12% vs last month" Icon={AlertTriangle} />
        <StatCard label="High Priority Risks" value="9" trend="▲ 18% vs last week" Icon={AlertOctagon} />
        <StatCard label="Total Issues" value="36" trend="▼ 5% vs last month" Icon={AlertOctagon} />
        <StatCard label="Open Items" value="23" trend="▼ 8% vs last month" Icon={Clock4} />
        <StatCard label="Mitigated" value="15" trend="▲ 10% vs last month" Icon={CheckCircle2} />
        <StatCard label="Overdue" value="7" trend="▼ 23% vs last week" Icon={AlertTriangle} />
      </section>

      {/* HORIZONTAL TAB NAVIGATION */}
      <div className="mt-6 border-b border-white/5 flex flex-wrap gap-1">
        {tabs.map((t) => {
          const name = t.name.startsWith("Accepted") ? "Accepted" : t.name;
          const isAct = activeTab === name;
          return (
            <button
              key={t.name}
              onClick={() => setActiveTab(name as any)}
              className={`px-4.5 py-3 text-xs font-bold transition cursor-pointer border-b-2 relative ${
                isAct ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <span className="flex items-center gap-1.5">
                {t.name}
                {t.badge && (
                  <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-primary/20 text-[9px] font-extrabold text-primary px-1 shadow-[0_0_8px_rgba(255,197,36,0.15)]">
                    {t.badge}
                  </span>
                )}
                {t.count && (
                  <span className="text-[10px] text-muted-foreground/60 font-semibold">
                    ({t.count})
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTAINER VIEWS */}
      {activeTab === "AI Suggested" && (
        <section className="mt-5 grid gap-4 xl:grid-cols-[1.6fr_0.9fr]">
          
          {/* LEFT: AI Suggested Risks Table */}
          <article className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card p-5 flex flex-col light:border-black/[0.08] light:bg-white light:shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4.5">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold text-foreground">AI Suggested Risks</h2>
                  <span className="inline-flex h-4 min-w-4 items-center justify-center rounded bg-primary/25 text-[9px] font-extrabold text-primary px-1">
                    6
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Automatically generated from meetings, tasks, docs, and updates
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                  Last analysis: 20 May 2025, 10:30 AM
                </span>
                <button className="flex items-center gap-1 rounded-md border border-border bg-card px-2.5 py-1.5 text-[10px] font-bold text-foreground hover:bg-secondary transition cursor-pointer">
                  <RotateCw className="h-3 w-3 text-muted-foreground" />
                  Run AI Analysis
                </button>
              </div>
            </div>

            {/* Suggested Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[700px]">
                <thead>
                  <tr className="border-b border-white/5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    <th className="pb-2.5 font-semibold">Risk</th>
                    <th className="pb-2.5 font-semibold">Source</th>
                    <th className="pb-2.5 font-semibold">Confidence</th>
                    <th className="pb-2.5 font-semibold text-center">Score (L/I)</th>
                    <th className="pb-2.5 font-semibold">Priority</th>
                    <th className="pb-2.5 font-semibold max-w-[200px]">Suggested Because</th>
                    <th className="pb-2.5 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {suggestedRisks.map((s) => (
                    <tr key={s.id} className="hover:bg-white/[0.01] transition">
                      <td className="py-3.5 font-bold text-foreground max-w-[150px] truncate">{s.title}</td>
                      <td className="py-3.5">
                        <span className="bg-white/5 px-1.5 py-0.5 rounded border border-white/5 text-[9px] font-bold uppercase text-foreground">
                          {s.source}
                        </span>
                      </td>
                      <td className="py-3.5">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground text-[10px]">{s.confidence}%</span>
                          <div className="h-1.5 w-16 rounded-full bg-secondary overflow-hidden shrink-0">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${s.confidence}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 text-center">
                        <div className="flex flex-col items-center">
                          <span className={`inline-flex items-center justify-center h-5 w-5 rounded font-extrabold text-[10px] ${
                            s.score >= 15 ? "bg-rose-500/10 text-rose-500 border border-rose-500/20" :
                            s.score >= 10 ? "bg-amber-500/10 text-amber-500 border border-amber-500/20" :
                            "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20"
                          }`}>
                            {s.score}
                          </span>
                          <span className="text-[9px] text-muted-foreground mt-0.5">({s.likelihood} × {s.impact})</span>
                        </div>
                      </td>
                      <td className="py-3.5">
                        <span className={`inline-flex items-center rounded px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                          s.priority === "High" ? "bg-rose-500/10 text-rose-500 border border-rose-500/20" : "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                        }`}>
                          {s.priority}
                        </span>
                      </td>
                      <td className="py-3.5 text-[10.5px] text-muted-foreground max-w-[200px] leading-snug whitespace-normal">
                        {s.because}
                      </td>
                      <td className="py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button className="h-7 rounded-md bg-purple-600 text-white px-2.5 text-[10px] font-bold hover:bg-purple-700 transition cursor-pointer">
                            Accept
                          </button>
                          <button className="h-7 rounded-md border border-border bg-card px-2.5 text-[10px] font-bold text-foreground hover:bg-secondary transition cursor-pointer">
                            Edit
                          </button>
                          <button className="p-1 rounded hover:bg-white/5 text-muted-foreground hover:text-foreground">
                            <MoreVertical className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button className="mt-4 w-full flex items-center justify-center gap-1 text-[11px] font-bold text-muted-foreground hover:text-foreground transition py-1">
              View all suggested risks (6) <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </article>

          {/* RIGHT: AI Insights & Recommendations */}
          <div className="space-y-4">
            {/* AI Insights */}
            <article className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card p-5 flex flex-col light:border-black/[0.08] light:bg-white light:shadow-sm">
              <h2 className="text-sm font-bold text-foreground mb-4">AI Insights</h2>
              <ul className="space-y-3.5">
                <li className="flex items-start gap-3 p-3 rounded-xl border border-blue-500/20 bg-blue-500/5">
                  <Sparkles className="h-4.5 w-4.5 text-blue-400 shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-foreground">3 new risks detected since yesterday</h4>
                    <button className="text-[10px] font-bold text-blue-400 hover:underline mt-1.5 flex items-center gap-0.5 cursor-pointer">
                      Review now <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </li>

                <li className="flex items-start gap-3 p-3 rounded-xl border border-rose-500/20 bg-rose-500/5">
                  <AlertTriangle className="h-4.5 w-4.5 text-rose-400 shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-foreground">2 risks have increased in score</h4>
                    <button className="text-[10px] font-bold text-rose-400 hover:underline mt-1.5 flex items-center gap-0.5 cursor-pointer">
                      Review changes <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </li>

                <li className="flex items-start gap-3 p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-foreground">1 risk has been automatically closed</h4>
                    <button className="text-[10px] font-bold text-emerald-400 hover:underline mt-1.5 flex items-center gap-0.5 cursor-pointer">
                      View closed items <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </li>
              </ul>
            </article>

            {/* Recommendations (BETA) */}
            <article className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card p-5 flex flex-col light:border-black/[0.08] light:bg-white light:shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-sm font-bold text-foreground">Recommendations</h2>
                <span className="inline-flex items-center rounded-full bg-primary/20 px-2 py-0.25 text-[8px] font-extrabold text-primary border border-primary/25 uppercase tracking-wide">
                  Beta
                </span>
              </div>

              <ul className="space-y-3.5">
                <li className="flex items-center justify-between p-3 rounded-xl border border-border bg-card/45">
                  <span className="text-[11px] font-semibold text-foreground max-w-[170px] leading-snug">
                    Increase Azure OpenAI quota limit or optimize usage.
                  </span>
                  <button className="h-7 rounded-md border border-border bg-card px-2.5 text-[10px] font-bold text-foreground hover:bg-secondary transition cursor-pointer">
                    Apply
                  </button>
                </li>

                <li className="flex items-center justify-between p-3 rounded-xl border border-border bg-card/45">
                  <span className="text-[11px] font-semibold text-foreground max-w-[170px] leading-snug">
                    Escalate vendor delay to procurement team.
                  </span>
                  <button className="h-7 rounded-md border border-border bg-card px-2.5 text-[10px] font-bold text-foreground hover:bg-secondary transition cursor-pointer">
                    Apply
                  </button>
                </li>

                <li className="flex items-center justify-between p-3 rounded-xl border border-border bg-card/45">
                  <span className="text-[11px] font-semibold text-foreground max-w-[170px] leading-snug">
                    Reallocate resources to reduce overallocation.
                  </span>
                  <button className="h-7 rounded-md border border-border bg-card px-2.5 text-[10px] font-bold text-foreground hover:bg-secondary transition cursor-pointer">
                    Apply
                  </button>
                </li>
              </ul>

              <button className="mt-4 w-full flex items-center justify-center gap-1 text-[11px] font-bold text-muted-foreground hover:text-foreground transition py-1">
                View all recommendations <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </article>
          </div>
        </section>
      )}

      {/* SECTION 3: Accepted Risks & Issues register */}
      <section className="mt-6 grid gap-4 xl:grid-cols-[1.7fr_0.8fr]">
        
        {/* Register Table */}
        <article className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card p-5 flex flex-col light:border-black/[0.08] light:bg-white light:shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4.5 border-b border-white/5 pb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-foreground">Accepted Risks & Issues</h2>
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded bg-secondary text-[9px] font-extrabold text-muted-foreground px-1">
                18
              </span>
            </div>

            {/* Filter controls */}
            <div className="flex items-center gap-2 flex-wrap">
              <button className="flex items-center gap-1 rounded-md border border-border bg-card px-2.5 py-1.5 text-[11px] font-semibold text-foreground hover:bg-secondary transition cursor-pointer">
                All Projects
                <ChevronDown className="h-3 w-3 opacity-60" />
              </button>
              <button className="flex items-center gap-1 rounded-md border border-border bg-card px-2.5 py-1.5 text-[11px] font-semibold text-foreground hover:bg-secondary transition cursor-pointer">
                All Owners
                <ChevronDown className="h-3 w-3 opacity-60" />
              </button>
              <button className="flex items-center gap-1 rounded-md border border-border bg-card px-2.5 py-1.5 text-[11px] font-semibold text-foreground hover:bg-secondary transition cursor-pointer">
                All Priorities
                <ChevronDown className="h-3 w-3 opacity-60" />
              </button>
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 h-3.25 w-3.25 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="h-8 w-36 rounded-md border border-border bg-card/60 pl-8 pr-2.5 text-[11px] text-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition"
                />
              </div>
              <button className="p-1.75 rounded-md border border-border bg-card hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer">
                <Filter className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[800px]">
              <thead>
                <tr className="border-b border-white/5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="pb-2.5 font-semibold">ID</th>
                  <th className="pb-2.5 font-semibold">Title</th>
                  <th className="pb-2.5 font-semibold">Type</th>
                  <th className="pb-2.5 font-semibold">Project</th>
                  <th className="pb-2.5 font-semibold">Owner</th>
                  <th className="pb-2.5 font-semibold">Priority</th>
                  <th className="pb-2.5 font-semibold text-center">Score</th>
                  <th className="pb-2.5 font-semibold text-center">Status</th>
                  <th className="pb-2.5 font-semibold text-center">Trend</th>
                  <th className="pb-2.5 font-semibold">Due Date</th>
                  <th className="pb-2.5 font-semibold">Updated</th>
                  <th className="pb-2.5 font-semibold text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {acceptedRisks.map((r) => (
                  <tr key={r.id} className="hover:bg-white/[0.01] transition">
                    <td className="py-3 text-[10.5px] font-bold text-muted-foreground">{r.id}</td>
                    <td className="py-3 font-semibold text-foreground max-w-[170px] truncate">{r.title}</td>
                    <td className="py-3">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide border ${
                        r.type === "Risk" ? "bg-rose-500/10 text-rose-400 border-rose-500/20" : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                      }`}>
                        {r.type}
                      </span>
                    </td>
                    <td className="py-3 text-muted-foreground font-medium max-w-[150px] truncate">{r.project}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-1.5">
                        <Avatar name={r.owner} size="sm" />
                        <span className="font-medium text-foreground text-[11px] truncate max-w-[80px]">{r.owner}</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <span className={`inline-flex items-center rounded px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                        r.priority === "High" ? "bg-rose-500/10 text-rose-500 border border-rose-500/20" :
                        r.priority === "Medium" ? "bg-amber-500/10 text-amber-500 border border-amber-500/20" :
                        "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                      }`}>
                        {r.priority}
                      </span>
                    </td>
                    <td className="py-3 text-center">
                      <span className={`inline-flex items-center justify-center h-5 w-5 rounded font-extrabold text-[10px] ${
                        r.score >= 15 ? "bg-rose-500/10 text-rose-500" :
                        r.score >= 10 ? "bg-amber-500/10 text-amber-500" :
                        r.score >= 5 ? "bg-yellow-500/10 text-yellow-500" :
                        "bg-emerald-500/10 text-emerald-500"
                      }`}>
                        {r.score}
                      </span>
                    </td>
                    <td className="py-3 text-center">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold border uppercase tracking-wider ${
                        r.status === "Open" ? "bg-rose-500/10 text-rose-400 border-rose-500/20" : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                      }`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="py-3 text-center">
                      <span className={`font-bold text-[10.5px] ${
                        r.trendDir === "up" ? "text-rose-500" :
                        r.trendDir === "down" ? "text-emerald-500" :
                        "text-muted-foreground"
                      }`}>
                        {r.trend}
                      </span>
                    </td>
                    <td className="py-3 text-muted-foreground font-medium">{r.due}</td>
                    <td className="py-3 text-muted-foreground font-medium">{r.updated}</td>
                    <td className="py-3 text-right">
                      <button className="p-1 rounded hover:bg-white/5 text-muted-foreground hover:text-foreground">
                        <MoreVertical className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-4">
            <span className="text-[10px] text-muted-foreground font-medium">
              Score: Impact × Likelihood | (1-4 Low) (5-9 Medium) (10-14 High) (15-25 Critical)
            </span>
            <button className="flex items-center gap-1 text-[11px] font-bold text-muted-foreground hover:text-foreground transition py-1">
              View all accepted risks & issues <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </article>

        {/* RIGHT: Quick Actions */}
        <article className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card p-5 flex flex-col justify-between light:border-black/[0.08] light:bg-white light:shadow-sm">
          <div>
            <h2 className="text-sm font-bold text-foreground mb-4">Quick Actions</h2>
            <ul className="space-y-2.5">
              <li>
                <button className="w-full flex items-center justify-between p-3 rounded-xl border border-border bg-card/65 hover:bg-secondary transition cursor-pointer text-left">
                  <div className="flex items-center gap-2.5">
                    <Plus className="h-4.5 w-4.5 text-primary" />
                    <span className="text-xs font-bold text-foreground">Add Risk / Issue</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </button>
              </li>
              <li>
                <button className="w-full flex items-center justify-between p-3 rounded-xl border border-border bg-card/65 hover:bg-secondary transition cursor-pointer text-left">
                  <div className="flex items-center gap-2.5">
                    <Download className="h-4.5 w-4.5 text-muted-foreground" />
                    <span className="text-xs font-bold text-foreground">Upload Risk Register</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </button>
              </li>
              <li>
                <button className="w-full flex items-center justify-between p-3 rounded-xl border border-border bg-card/65 hover:bg-secondary transition cursor-pointer text-left">
                  <div className="flex items-center gap-2.5">
                    <Sliders className="h-4.5 w-4.5 text-muted-foreground" />
                    <span className="text-xs font-bold text-foreground">Risk Categories</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </button>
              </li>
              <li>
                <button className="w-full flex items-center justify-between p-3 rounded-xl border border-border bg-card/65 hover:bg-secondary transition cursor-pointer text-left">
                  <div className="flex items-center gap-2.5">
                    <Settings className="h-4.5 w-4.5 text-muted-foreground" />
                    <span className="text-xs font-bold text-foreground">Risk Matrix Settings</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </button>
              </li>
            </ul>
          </div>
        </article>
      </section>
    </WorkspacePage>
  );
}
