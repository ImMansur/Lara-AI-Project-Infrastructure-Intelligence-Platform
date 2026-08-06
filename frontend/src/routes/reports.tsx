import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/workspace-page";
import {
  Plus,
  FileText,
  Calendar,
  CheckCircle,
  Share2,
  Search,
  ChevronDown,
  FileBarChart2,
  Activity,
  TrendingUp,
  MoreHorizontal,
  Copy,
  Edit,
  Download,
  FileCheck,
  BarChart3,
  AlertTriangle,
  DollarSign,
  Users,
  Flag,
  Cloud,
  Zap,
  Settings,
  Upload,
  Sparkles,
  ChevronRight,
  Target,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/reports")({
  component: ReportsPage,
  head: () => ({
    meta: [
      { title: "Reports — Lara" },
      {
        name: "description",
        content: "AI-powered reports and insights across all your projects.",
      },
    ],
  }),
});

// ─────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────
const recentReports = [
  {
    id: "1",
    name: "Executive Summary - May 2025",
    project: "AI Platform Modernization",
    type: "Executive Summary",
    typeBadge: "purple",
    generatedBy: { name: "John Doe", initials: "JD", avatar: "" },
    lastUpdated: "20 May 2025\n10:35 AM",
    status: "Completed" as const,
  },
  {
    id: "2",
    name: "Weekly Status Report - W26",
    project: "Cloud Migration Program",
    type: "Weekly Status",
    typeBadge: "emerald",
    generatedBy: { name: "Sarah Wilson", initials: "SW", avatar: "" },
    lastUpdated: "20 May 2025\n09:12 AM",
    status: "Completed" as const,
  },
  {
    id: "3",
    name: "Sprint Report - Sprint 18",
    project: "Data Analytics Platform",
    type: "Sprint Report",
    typeBadge: "amber",
    generatedBy: { name: "Mike Johnson", initials: "MJ", avatar: "" },
    lastUpdated: "19 May 2025\n04:40 PM",
    status: "Completed" as const,
  },
  {
    id: "4",
    name: "Client Status Report - FY Q2",
    project: "Customer 360 Platform",
    type: "Client Report",
    typeBadge: "cyan",
    generatedBy: { name: "John Doe", initials: "JD", avatar: "" },
    lastUpdated: "19 May 2025\n02:35 PM",
    status: "Pending Approval" as const,
  },
  {
    id: "5",
    name: "Infrastructure Report - May",
    project: "AI Platform Modernization",
    type: "Infrastructure",
    typeBadge: "indigo",
    generatedBy: { name: "Priya Sharma", initials: "PS", avatar: "" },
    lastUpdated: "18 May 2025\n11:05 AM",
    status: "Completed" as const,
  },
  {
    id: "6",
    name: "Risk Report - May 2025",
    project: "Security & Compliance Hub",
    type: "Risk Report",
    typeBadge: "rose",
    generatedBy: { name: "Sarah Wilson", initials: "SW", avatar: "" },
    lastUpdated: "18 May 2025\n10:00 AM",
    status: "Completed" as const,
  },
];

const scheduledReports = [
  {
    id: "s1",
    name: "Weekly Status Report",
    project: "AI Platform Modernization",
    schedule: "Every Monday, 09:00 AM",
    nextRun: "26 Jun 2025\n09:00 AM",
    recipients: ["JD", "SW", "+4"],
    recipientCount: 6,
    status: "Active" as const,
  },
  {
    id: "s2",
    name: "Executive Summary",
    project: "Cloud Migration Program",
    schedule: "Every Friday, 05:00 PM",
    nextRun: "23 May 2025\n05:00 PM",
    recipients: ["JD", "SW", "+6"],
    recipientCount: 8,
    status: "Active" as const,
  },
  {
    id: "s3",
    name: "Monthly Client Report",
    project: "Customer 360 Platform",
    schedule: "1st of every month, 10:00 AM",
    nextRun: "01 Jun 2025\n10:00 AM",
    recipients: ["JD", "+3"],
    recipientCount: 4,
    status: "Active" as const,
  },
  {
    id: "s4",
    name: "AI Cost Report",
    project: "AI Platform Modernization",
    schedule: "Every Sunday, 08:00 AM",
    nextRun: "25 May 2025\n08:00 AM",
    recipients: ["MK", "+2"],
    recipientCount: 3,
    status: "Active" as const,
  },
];

const reportTemplates = [
  { icon: FileBarChart2, label: "Executive Summary", color: "text-purple-400" },
  { icon: Activity, label: "Weekly Status", color: "text-emerald-400" },
  { icon: TrendingUp, label: "Sprint Report", color: "text-amber-400" },
  { icon: Users, label: "Client Report", color: "text-cyan-400" },
  { icon: AlertTriangle, label: "Risk Report", color: "text-rose-400" },
  { icon: Cloud, label: "Infrastructure Report", color: "text-indigo-400" },
  { icon: DollarSign, label: "AI Cost Report", color: "text-info" },
  { icon: Plus, label: "Custom Report", color: "text-primary" },
];

const aiInsights = [
  {
    icon: TrendingUp,
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-400/15",
    title: "AI Platform Modernization",
    metric: "15% improvement in on-time task",
    subtitle: "completion since last report",
    linkText: "View details",
  },
  {
    icon: AlertTriangle,
    iconColor: "text-rose-400",
    iconBg: "bg-rose-400/15",
    title: "7 new risks identified",
    metric: "Since last report:",
    subtitle: "2 active projects",
    linkText: "View details",
  },
  {
    icon: DollarSign,
    iconColor: "text-info",
    iconBg: "bg-info/15",
    title: "Azure spend increased by",
    metric: "12% ($5,426) this month",
    subtitle: "Compared to last month",
    linkText: "View cost analysis",
  },
  {
    icon: Target,
    iconColor: "text-purple-400",
    iconBg: "bg-purple-400/15",
    title: "81% milestone completion",
    metric: "Across all projects",
    subtitle: "3 projects above target",
    linkText: "View progress",
  },
];

function ReportsPage() {
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState("AI Platform Modernization");
  const [selectedReportType, setSelectedReportType] = useState("Infrastructure Report");
  const [selectedTemplates, setSelectedTemplates] = useState<string[]>(["Infrastructure Report"]);
  const [selectedSections, setSelectedSections] = useState<string[]>([
    "Project Overview",
    "Risks & Issues",
    "Cost & Usage",
  ]);

  const sections = [
    { id: "Project Overview", label: "Project Overview" },
    { id: "Timeline", label: "Timeline" },
    { id: "Tasks Summary", label: "Tasks Summary" },
    { id: "Risks & Issues", label: "Risks & Issues" },
    { id: "Meetings", label: "Meetings" },
    { id: "Infrastructure", label: "Infrastructure" },
    { id: "Cost & Usage", label: "Cost & Usage" },
    { id: "AI Insights", label: "AI Insights" },
    { id: "Recommendations", label: "Recommendations" },
  ];

  const toggleSection = (id: string) => {
    setSelectedSections((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const toggleTemplate = (label: string) => {
    setSelectedTemplates((prev) =>
      prev.includes(label) ? prev.filter((t) => t !== label) : [...prev, label]
    );
  };

  return (
    <WorkspacePage
      activeLabel="Reports"
      title="Reports"
      subtitle="AI-powered reports and insights across all your projects."
      actions={
        <button 
          onClick={() => setShowGenerateModal(true)}
          className="flex items-center gap-2 rounded-lg bg-primary text-black px-3.5 py-2 text-xs font-bold hover:bg-primary/95 transition shadow-[0_0_12px_rgba(255,197,36,0.25)]"
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
          Generate New Report
          <ChevronDown className="h-3.5 w-3.5 ml-0.5" />
        </button>
      }
    >
      {/* Top Stats */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        <StatCard
          icon={FileText}
          iconColor="text-purple-400"
          iconBg="bg-purple-400/15"
          label="Total Reports"
          value="128"
          trend="24% vs last month"
          trendUp
        />
        <StatCard
          icon={Calendar}
          iconColor="text-cyan-400"
          iconBg="bg-cyan-400/15"
          label="Scheduled Reports"
          value="24"
          trend="19% vs last month"
          trendUp
        />
        <StatCard
          icon={CheckCircle}
          iconColor="text-emerald-400"
          iconBg="bg-emerald-400/15"
          label="Generated Today"
          value="12"
          trend="33% vs yesterday"
          trendUp
        />
        <StatCard
          icon={FileCheck}
          iconColor="text-amber-400"
          iconBg="bg-amber-400/15"
          label="Pending Approval"
          value="7"
          trend="2 vs last week"
          trendUp
        />
        <StatCard
          icon={Share2}
          iconColor="text-info"
          iconBg="bg-info/15"
          label="Shared Reports"
          value="36"
          trend="18% vs last month"
          trendUp
        />
      </div>

      {/* Main Layout - Full Width */}
      <div className="mt-6 space-y-4">
        {/* Recent Reports */}
          <section className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
              <h2 className="text-sm font-bold text-foreground">Recent Reports</h2>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary transition">
                  All Projects
                  <ChevronDown className="h-3 w-3" />
                </button>
                <button className="text-xs font-semibold text-primary hover:underline flex items-center gap-1">
                  View all reports
                  <ChevronRight className="h-3 w-3" />
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-white/5 text-left text-[10px] uppercase tracking-wider text-muted-foreground">
                    <th className="px-4 py-3 font-bold">Report Name</th>
                    <th className="px-4 py-3 font-bold">Project</th>
                    <th className="px-4 py-3 font-bold">Report Type</th>
                    <th className="px-4 py-3 font-bold">Generated By</th>
                    <th className="px-4 py-3 font-bold">Last Updated</th>
                    <th className="px-4 py-3 font-bold">Status</th>
                    <th className="px-4 py-3 font-bold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentReports.map((report) => (
                    <tr
                      key={report.id}
                      className="border-b border-white/5 last:border-0 hover:bg-white/3 transition"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <FileBarChart2 className="h-4 w-4 text-info shrink-0" />
                          <span className="font-semibold text-foreground truncate max-w-[200px]">
                            {report.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{report.project}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold ${
                            report.typeBadge === "purple"
                              ? "bg-purple-500/15 text-purple-400 border border-purple-500/30"
                              : report.typeBadge === "emerald"
                              ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                              : report.typeBadge === "amber"
                              ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                              : report.typeBadge === "cyan"
                              ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30"
                              : report.typeBadge === "indigo"
                              ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/30"
                              : "bg-rose-500/15 text-rose-400 border border-rose-500/30"
                          }`}
                        >
                          {report.type}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <div className="h-5 w-5 rounded-full bg-gradient-to-br from-primary to-amber-500 flex items-center justify-center text-[9px] font-bold text-black">
                            {report.generatedBy.initials}
                          </div>
                          <span className="text-foreground font-medium">{report.generatedBy.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-pre-line leading-tight">
                        {report.lastUpdated}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            report.status === "Completed"
                              ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                              : "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                          }`}
                        >
                          {report.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button className="p-1.5 rounded-md hover:bg-white/5 text-rose-400 hover:text-rose-300 transition">
                            <Download className="h-3.5 w-3.5" />
                          </button>
                          <button className="p-1.5 rounded-md hover:bg-white/5 text-emerald-400 hover:text-emerald-300 transition">
                            <Copy className="h-3.5 w-3.5" />
                          </button>
                          <button className="p-1.5 rounded-md hover:bg-white/5 text-muted-foreground hover:text-foreground transition">
                            <MoreHorizontal className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Scheduled Reports */}
          <section className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
              <h2 className="text-sm font-bold text-foreground">Scheduled Reports</h2>
              <button className="text-xs font-semibold text-primary hover:underline flex items-center gap-1">
                View all schedules
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-white/5 text-left text-[10px] uppercase tracking-wider text-muted-foreground">
                    <th className="px-4 py-3 font-bold">Report Name</th>
                    <th className="px-4 py-3 font-bold">Project</th>
                    <th className="px-4 py-3 font-bold">Schedule</th>
                    <th className="px-4 py-3 font-bold">Next Run</th>
                    <th className="px-4 py-3 font-bold">Recipients</th>
                    <th className="px-4 py-3 font-bold">Status</th>
                    <th className="px-4 py-3 font-bold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {scheduledReports.map((report) => (
                    <tr
                      key={report.id}
                      className="border-b border-white/5 last:border-0 hover:bg-white/3 transition"
                    >
                      <td className="px-4 py-3 font-semibold text-foreground">{report.name}</td>
                      <td className="px-4 py-3 text-muted-foreground">{report.project}</td>
                      <td className="px-4 py-3 text-muted-foreground">{report.schedule}</td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-pre-line leading-tight">
                        {report.nextRun}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          {report.recipients.slice(0, 2).map((r, i) => (
                            <div
                              key={i}
                              className="h-6 w-6 rounded-full bg-gradient-to-br from-cyan-400 to-info flex items-center justify-center text-[9px] font-bold text-black border border-white/20"
                            >
                              {r}
                            </div>
                          ))}
                          {report.recipientCount > 2 && (
                            <span className="text-[10px] text-muted-foreground font-semibold">
                              +{report.recipientCount - 2}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          {report.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button className="p-1.5 rounded-md hover:bg-white/5 text-muted-foreground hover:text-foreground transition">
                            <Edit className="h-3.5 w-3.5" />
                          </button>
                          <button className="p-1.5 rounded-md hover:bg-white/5 text-muted-foreground hover:text-foreground transition">
                            <MoreHorizontal className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* AI Insights for Reports */}
          <section className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card p-4">
            <h2 className="text-sm font-bold text-foreground mb-3">AI Insights for Reports</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {aiInsights.map((insight, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-white/5 bg-white/2 p-3 hover:bg-white/5 transition"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${insight.iconBg} border border-white/10`}
                    >
                      <insight.icon className={`h-4.5 w-4.5 ${insight.iconColor}`} strokeWidth={2} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xs font-bold text-foreground leading-tight">{insight.title}</h3>
                      <p className="text-[11px] text-muted-foreground mt-0.5">{insight.metric}</p>
                      <p className="text-[10px] text-muted-foreground/80 mt-0.5">{insight.subtitle}</p>
                      <button className="mt-2 text-[10px] font-semibold text-primary hover:underline flex items-center gap-0.5">
                        {insight.linkText}
                        <ChevronRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
      </div>

      {/* Generate Report Modal */}
      {showGenerateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-background shadow-2xl m-4">
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/95 backdrop-blur px-6 py-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-bold text-foreground">Generate New Report</h2>
                <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-primary/20 text-primary border border-primary/30">
                  Beta
                </span>
              </div>
              <button
                onClick={() => setShowGenerateModal(false)}
                className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition"
              >
                <Plus className="h-5 w-5 rotate-45" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-8">
              {/* Step 1: Select Project */}
              <section>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                  1. Select Project
                </label>
                <button className="w-full flex items-center justify-between rounded-xl border border-border bg-secondary px-4 py-4 text-sm font-medium text-foreground hover:bg-secondary/80 hover:border-primary/50 transition-all duration-200 group shadow-lg">
                  <span className="group-hover:text-primary transition-colors text-base">{selectedProject}</span>
                  <ChevronDown className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </button>
              </section>

              {/* Templates Grid - Now below Project Selection */}
              <section className="border-t border-border pt-8">
                <h3 className="text-sm font-bold text-foreground mb-4">Choose a Template (Select Multiple)</h3>
                <div className="grid grid-cols-4 gap-4">
                  {reportTemplates.map((template, i) => {
                    const isSelected = selectedTemplates.includes(template.label);
                    return (
                      <label
                        key={i}
                        className={`flex flex-col items-center gap-2.5 rounded-2xl border p-4 transition-all duration-300 cursor-pointer group ${
                          isSelected
                            ? "bg-primary/10 border-primary/40 shadow-[0_0_20px_rgba(255,197,36,0.15)] scale-[1.02]"
                            : "bg-secondary border-border hover:bg-secondary/80 hover:border-primary/20 hover:scale-[1.02]"
                        }`}
                      >
                        <div className="relative">
                          <div className={`flex h-14 w-14 items-center justify-center rounded-xl border transition-colors ${
                            isSelected
                              ? "bg-primary/20 border-primary/30"
                              : "bg-card border-border group-hover:border-primary/20"
                          }`}>
                            <template.icon className={`h-7 w-7 ${template.color} transition-transform ${isSelected ? 'scale-110' : ''}`} strokeWidth={2} />
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleTemplate(template.label)}
                          className="sr-only"
                        />
                        <span className={`text-[11px] font-bold text-center leading-tight transition-colors ${
                          isSelected ? "text-primary" : "text-foreground group-hover:text-primary"
                        }`}>
                          {template.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </section>

              {/* Modal Actions */}
              <div className="flex gap-4 pt-8 border-t border-border">
                <button 
                  onClick={() => setShowGenerateModal(false)}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary px-4 py-3.5 text-sm font-bold text-foreground hover:bg-secondary/80 transition-all"
                >
                  Cancel
                </button>
                <button className="flex-[2] flex items-center justify-center gap-2 rounded-xl bg-primary text-black px-4 py-3.5 text-sm font-black hover:bg-primary/95 transition-all shadow-[0_0_20px_rgba(255,197,36,0.3)] hover:shadow-[0_0_25px_rgba(255,197,36,0.4)]">
                  <Zap className="h-5 w-5 fill-current" />
                  Generate Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </WorkspacePage>
  );
}

// ─────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────
function StatCard({
  icon: Icon,
  iconColor,
  iconBg,
  label,
  value,
  trend,
  trendUp,
}: {
  icon: any;
  iconColor: string;
  iconBg: string;
  label: string;
  value: string;
  trend: string;
  trendUp?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/5 bg-card p-4 shadow-sm glass-card flex items-center gap-3">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconBg} border border-white/10`}
      >
        <Icon className={`h-4.5 w-4.5 ${iconColor}`} strokeWidth={2} />
      </span>
      <div className="min-w-0">
        <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          {label}
        </div>
        <div className="font-display text-xl font-bold text-foreground leading-tight mt-0.5">
          {value}
        </div>
        <div
          className={`text-[10px] font-semibold mt-0.5 flex items-center gap-0.5 ${
            trendUp ? "text-emerald-500" : "text-muted-foreground"
          }`}
        >
          {trendUp && "▲ "}
          {trend}
        </div>
      </div>
    </div>
  );
}
