import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { WorkspacePage, StatCard } from "@/components/workspace-page";
import { AiInfraSection } from "@/components/projects/ai-infra-section";
import {
  ChevronRight,
  Star,
  Share2,
  Download,
  MoreVertical,
  CheckCircle,
  Flag,
  AlertTriangle,
  DollarSign,
  FileText,
  Calendar,
  User,
  Users,
  BarChart3,
  Activity,
  ChevronDown,
  FileBarChart2,
  Upload,
  Copy,
  Eye,
  TrendingUp,
  Clock,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Mail,
  Phone,
  Shield,
  Lock,
  Globe,
  Settings as SettingsIcon,
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from "recharts";

export const Route = createFileRoute("/project/$projectId")({
  component: ProjectDetailsPage,
  head: () => ({
    meta: [
      { title: "AI Platform Modernization — Lara" },
      { name: "description", content: "Project details and overview for AI Platform Modernization" },
    ],
  }),
});

const progressOverTimeData = [
  { date: "Jan 10", actual: 15, planned: 10 },
  { date: "Feb 10", actual: 28, planned: 25 },
  { date: "Mar 10", actual: 42, planned: 40 },
  { date: "Apr 10", actual: 58, planned: 55 },
  { date: "May 10", actual: 68, planned: 70 },
  { date: "Jun 10", actual: 75, planned: 85 },
  { date: "Jun 30", actual: 75, planned: 100 },
];

const taskStatusData = [
  { name: "Completed", value: 46, count: 46, color: "#10b981" },
  { name: "In Progress", value: 17, count: 10, color: "#f59e0b" },
  { name: "Not Started", value: 13, count: 8, color: "#6b7280" },
  { name: "Blocked", value: 0, count: 0, color: "#ef4444" },
];

const milestones = [
  { name: "Requirements & Analysis", description: "Define requirements and document system", progress: 100, dueDate: "Feb 15, 2025", status: "completed" },
  { name: "Platform Design", description: "Architecture design and approval", progress: 100, dueDate: "Mar 15, 2025", status: "completed" },
  { name: "Core Development", description: "Build core platform components", progress: 60, dueDate: "May 15, 2025", status: "in-progress" },
  { name: "Testing & QA", description: "System testing and quality assurance", progress: 20, dueDate: "Jun 10, 2025", status: "in-progress" },
  { name: "Deployment & Go Live", description: "Production deployment and go live", progress: 0, dueDate: "Jun 30, 2025", status: "not-started" },
];

const topRisks = [
  { title: "Integration complexity with legacy systems may cause delays", level: "High", severity: "High", badge: "bg-rose-500/10 text-rose-500 border-rose-500/20" },
  { title: "Resource dependency on third-party services", level: "Medium", severity: "Medium", badge: "bg-amber-500/10 text-amber-500 border-amber-500/20" },
  { title: "Potential cost overrun in cloud services", level: "Medium", severity: "Medium", badge: "bg-amber-500/10 text-amber-500 border-amber-500/20" },
  { title: "Security vulnerabilities in data pipeline", level: "Low", severity: "Low", badge: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" },
];

const keyDocuments = [
  { name: "Project Charter", type: "DOCX", size: "2.4 MB", uploadDate: "May 15, 2025", icon: FileText, color: "text-blue-500" },
  { name: "Architecture Diagram v2.1", type: "PDF", size: "14.2 MB", uploadDate: "May 16, 2025", icon: FileBarChart2, color: "text-rose-500" },
  { name: "Requirements Specification", type: "DOCX", size: "312 KB", uploadDate: "May 15, 2025", icon: FileText, color: "text-blue-500" },
  { name: "Test Plan", type: "XLSX", size: "318 KB", uploadDate: "May 16, 2025", icon: BarChart3, color: "text-emerald-500" },
];

const recentActivity = [
  { user: "Sarah Johnson", initials: "SJ", action: "updated task progress", detail: "UI/UX Review in Mobile App Redesign", time: "10 ago" },
  { user: "Michael Brown", initials: "MB", action: "uploaded a new document", detail: "Architecture Diagram v2.1", time: "4h ago" },
  { user: "Emily Davis", initials: "ED", action: "created a new risk", detail: "AI Model Performance Risk", time: "1d ago" },
  { user: "David Wilson", initials: "DW", action: "changed project status", detail: "From At Risk to On Track", time: "1d ago" },
];

const tasks = [
  { id: "T-101", name: "Setup development environment", assignee: "John Doe", status: "Completed", priority: "High", dueDate: "Jan 15, 2025", progress: 100 },
  { id: "T-102", name: "Design system architecture", assignee: "Michael Brown", status: "Completed", priority: "High", dueDate: "Jan 25, 2025", progress: 100 },
  { id: "T-103", name: "Implement authentication module", assignee: "Emily Davis", status: "In Progress", priority: "High", dueDate: "May 20, 2025", progress: 75 },
  { id: "T-104", name: "Build API endpoints", assignee: "David Wilson", status: "In Progress", priority: "Medium", dueDate: "May 25, 2025", progress: 60 },
  { id: "T-105", name: "Create UI components", assignee: "Sarah Johnson", status: "In Progress", priority: "Medium", dueDate: "Jun 5, 2025", progress: 45 },
  { id: "T-106", name: "Write unit tests", assignee: "James Carter", status: "Not Started", priority: "Medium", dueDate: "Jun 10, 2025", progress: 0 },
  { id: "T-107", name: "Integration testing", assignee: "Emma Lee", status: "Not Started", priority: "High", dueDate: "Jun 15, 2025", progress: 0 },
  { id: "T-108", name: "Performance optimization", assignee: "Robert Smith", status: "Not Started", priority: "Low", dueDate: "Jun 20, 2025", progress: 0 },
];

const issues = [
  { id: "I-001", title: "Database connection timeout", status: "Open", priority: "High", assignee: "Michael Brown", createdDate: "May 10, 2025" },
  { id: "I-002", title: "UI rendering bug on mobile", status: "In Progress", priority: "Medium", assignee: "Sarah Johnson", createdDate: "May 12, 2025" },
  { id: "I-003", title: "API response delay", status: "Open", priority: "Medium", assignee: "David Wilson", createdDate: "May 14, 2025" },
  { id: "I-004", title: "Documentation missing", status: "Resolved", priority: "Low", assignee: "Emily Davis", createdDate: "May 8, 2025" },
];

const teamMembers = [
  { name: "John Doe", role: "Project Manager", email: "john.doe@lara.tech", avatar: "JD", color: "from-amber-500 to-orange-600", tasksCount: 12, hoursLogged: 156 },
  { name: "Michael Brown", role: "Lead Developer", email: "michael.brown@lara.tech", avatar: "MB", color: "from-blue-500 to-indigo-600", tasksCount: 18, hoursLogged: 224 },
  { name: "Emily Davis", role: "UI/UX Designer", email: "emily.davis@lara.tech", avatar: "ED", color: "from-pink-500 to-rose-600", tasksCount: 10, hoursLogged: 132 },
  { name: "David Wilson", role: "Backend Developer", email: "david.wilson@lara.tech", avatar: "DW", color: "from-purple-500 to-violet-600", tasksCount: 15, hoursLogged: 189 },
  { name: "Sarah Johnson", role: "Frontend Developer", email: "sarah.johnson@lara.tech", avatar: "SJ", color: "from-emerald-500 to-teal-600", tasksCount: 14, hoursLogged: 178 },
  { name: "James Carter", role: "QA Engineer", email: "james.carter@lara.tech", avatar: "JC", color: "from-cyan-500 to-blue-500", tasksCount: 8, hoursLogged: 98 },
  { name: "Emma Lee", role: "DevOps Engineer", email: "emma.lee@lara.tech", avatar: "EL", color: "from-red-500 to-orange-500", tasksCount: 11, hoursLogged: 142 },
  { name: "Robert Smith", role: "Security Specialist", email: "robert.smith@lara.tech", avatar: "RS", color: "from-violet-500 to-purple-600", tasksCount: 9, hoursLogged: 116 },
];

const reports = [
  { name: "Weekly Status Report", type: "Status Update", generatedDate: "May 15, 2025", generatedBy: "John Doe", size: "2.4 MB" },
  { name: "Budget Analysis Q2", type: "Financial", generatedDate: "May 10, 2025", generatedBy: "John Doe", size: "1.8 MB" },
  { name: "Risk Assessment Report", type: "Risk Analysis", generatedDate: "May 8, 2025", generatedBy: "Emily Davis", size: "3.2 MB" },
  { name: "Performance Metrics", type: "Analytics", generatedDate: "May 5, 2025", generatedBy: "Michael Brown", size: "4.1 MB" },
];

function getTaskStatusClass(status: string) {
  if (status === "Completed") return "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20";
  if (status === "In Progress") return "bg-amber-500/10 text-amber-500 border border-amber-500/20";
  return "bg-secondary text-muted-foreground border border-border";
}

function getTaskPriorityClass(priority: string) {
  if (priority === "High") return "bg-rose-500/10 text-rose-500 border border-rose-500/20";
  if (priority === "Medium") return "bg-blue-500/10 text-blue-500 border border-blue-500/20";
  return "bg-gray-500/10 text-gray-500 border border-gray-500/20";
}

function getIssueStatusClass(status: string) {
  if (status === "Resolved") return "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20";
  if (status === "In Progress") return "bg-amber-500/10 text-amber-500 border border-amber-500/20";
  return "bg-rose-500/10 text-rose-500 border border-rose-500/20";
}

function getIssuePriorityClass(priority: string) {
  if (priority === "High") return "bg-rose-500/10 text-rose-500 border border-rose-500/20";
  if (priority === "Medium") return "bg-amber-500/10 text-amber-500 border border-amber-500/20";
  return "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20";
}

function ProjectDetailsPage() {
  const [activeTab, setActiveTab] = useState("Overview");
  const params = Route.useParams();
  const projectId = params.projectId || "ai-platform-modernization";

  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({
    progress: false,
    tasks: false,
    milestones: false,
    infra: false,
    risks: false,
    details: false,
    activity: false,
    documents: false,
  });

  const [copilotResponses, setCopilotResponses] = useState<string>("");
  const [copilotLoading, setCopilotLoading] = useState(false);
  const [copilotQuery, setCopilotQuery] = useState("");
  const [selectedIntegration, setSelectedIntegration] = useState("GitHub");

  const handleCopilotQuery = (q: string) => {
    setCopilotLoading(true);
    setCopilotQuery(q);
    setTimeout(() => {
      setCopilotLoading(false);
      if (q === "Explain Delay") {
        setCopilotResponses("📊 UAT & Validation delay: Code coverage and GPU scaling bottlenecks in UAT test cycles have caused a 3-day shift. Recommended: Route UAT execution to Standard_NVadsA10_v5.");
      } else if (q === "Summarize Risks") {
        setCopilotResponses("⚠️ Top Risks: 1. Ingestion latency spikes predicted on telemetry pathways. 2. GPU quota scaling constraints during validation traffic.");
      } else if (q === "Predict completion") {
        setCopilotResponses("🔮 Completion forecast: 94% schedule completion probability by June 30, 2025. Budget headroom is healthy at $180,000.");
      } else if (q === "Generate Report") {
        setCopilotResponses("📄 Status Report: Compiled executive status successfully. [Download PDF report] / [Post to Slack].");
      } else {
        setCopilotResponses(`🤖 LARA AI: I have analyzed your query "${q}". Telemetry metrics look healthy, and resources are 92% utilized.`);
      }
    }, 600);
  };

  const [showAllSettings, setShowAllSettings] = useState(false);

  const tabs = ["Overview", "Tasks", "Milestones", "Documents", "Risks", "Issues", "Reports", "Team", "Integrations"];

  // Helper to render stats row only on Overview
  const renderStatsRow = () => {
    if (activeTab !== "Overview") return null;
    return (
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <StatCard
          icon={BarChart3}
          iconColor="text-purple-500"
          iconBg="bg-purple-500/10"
          label="Overall Progress"
          value="75%"
          trend="▲ 6% vs last month"
          trendUp={true}
        />
        <StatCard
          icon={CheckCircle}
          iconColor="text-emerald-500"
          iconBg="bg-emerald-500/10"
          label="Tasks Completed"
          value="45 / 60"
          trend="▲ 12% vs last month"
          trendUp={true}
        />
        <StatCard
          icon={Flag}
          iconColor="text-amber-500"
          iconBg="bg-amber-500/10"
          label="Milestones Completed"
          value="3 / 5"
          trend="On Track"
          trendUp={true}
        />
        <StatCard
          icon={AlertTriangle}
          iconColor="text-rose-500"
          iconBg="bg-rose-500/10"
          label="Risks"
          value="2"
          trend="View details"
          trendUp={false}
        />
        <StatCard
          icon={DollarSign}
          iconColor="text-blue-500"
          iconBg="bg-blue-500/10"
          label="Budget Used"
          value="$320,000"
          trend="64% of $500,000"
          trendUp={true}
        />
      </div>
    );
  };

  return (
    <WorkspacePage
      activeLabel="Projects"
      title=""
      subtitle=""
      showActions={false}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
        <Link to="/dashboard" className="hover:text-foreground transition">
          Dashboard
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to="/projects" className="hover:text-foreground transition">
          Projects
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-foreground font-medium">AI Platform Modernization</span>
      </div>

      {/* Project Header */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-foreground">AI Platform Modernization</h1>
            <span className="px-2.5 py-1 rounded-md text-xs font-semibold border bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
              On Track
            </span>
            <button className="text-muted-foreground hover:text-primary transition">
              <Star className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" />
              <span className="font-medium text-foreground">Owner: John Doe</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              <span>Jan 10, 2025 – Jun 30, 2025</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded text-[10px] font-semibold border bg-blue-500/10 text-blue-500 border-blue-500/20">
                Technology
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" />
              <span>8 Members</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card text-foreground text-sm font-medium hover:bg-secondary transition">
            <Share2 className="h-4 w-4" />
            Share
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card text-foreground text-sm font-medium hover:bg-secondary transition">
            <Download className="h-4 w-4" />
            Export
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
          <button 
            onClick={() => {
              setActiveTab("Integrations");
              setShowAllSettings(true);
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-primary/40 bg-primary text-black text-sm font-semibold hover:bg-primary/90 transition shadow-[0_0_20px_rgba(255,197,36,0.3)] cursor-pointer"
          >
            Edit Project
          </button>
          <button className="p-2 rounded-lg border border-border bg-card text-muted-foreground hover:bg-secondary transition">
            <MoreVertical className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 border-b border-border">
        <div className="flex items-center gap-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setShowAllSettings(false);
              }}
              className={`pb-3 text-sm font-medium transition relative ${activeTab === tab
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
                } cursor-pointer`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Row */}
      {renderStatsRow()}

      {activeTab === "Overview" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Charts & Lists */}
            <div className="lg:col-span-2 space-y-6">
              {/* Progress Over Time Chart */}
              <section id="sec-progress" className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden transition-all duration-300">
                <div 
                  className="flex items-center justify-between p-5 cursor-pointer select-none hover:bg-white/[0.01] transition border-b border-border/20"
                  onClick={() => setCollapsedSections(prev => ({ ...prev, progress: !prev.progress }))}
                >
                  <h3 className="font-semibold text-sm text-foreground flex items-center gap-2">
                    <span>📈</span> Progress Over Time
                  </h3>
                  <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${collapsedSections.progress ? "" : "transform rotate-180"}`} />
                </div>
                {!collapsedSections.progress && (
                  <div className="p-5 pt-3 animate-fadeIn">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs text-muted-foreground">Historical vs. Planned Schedule</span>
                      <div className="flex items-center gap-4 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          <span className="text-muted-foreground">Actual</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-gray-400" />
                          <span className="text-muted-foreground">Planned</span>
                        </div>
                      </div>
                    </div>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={progressOverTimeData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0 0 / 0.1)" />
                          <XAxis dataKey="date" tick={{ fontSize: 11, fill: "oklch(0.6 0 0)" }} />
                          <YAxis tick={{ fontSize: 11, fill: "oklch(0.6 0 0)" }} tickFormatter={(val) => `${val}%`} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "oklch(0.2 0 0)",
                              border: "1px solid oklch(0.3 0 0)",
                              borderRadius: "8px",
                              fontSize: "12px",
                            }}
                          />
                          <Line type="monotone" dataKey="actual" stroke="#5ce1e6" strokeWidth={3} dot={{ r: 4, stroke: "#5ce1e6", strokeWidth: 2, fill: "#07090e" }} activeDot={{ r: 6 }} />
                          <Line type="monotone" dataKey="planned" stroke="#9ca3af" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3, stroke: "#9ca3af", strokeWidth: 1, fill: "#07090e" }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}
              </section>

              {/* Task Status Chart */}
              <section id="sec-tasks" className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden transition-all duration-300">
                <div 
                  className="flex items-center justify-between p-5 cursor-pointer select-none hover:bg-white/[0.01] transition border-b border-border/20"
                  onClick={() => setCollapsedSections(prev => ({ ...prev, tasks: !prev.tasks }))}
                >
                  <h3 className="font-semibold text-sm text-foreground flex items-center gap-2">
                    <span>📊</span> Task Status Breakdown
                  </h3>
                  <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${collapsedSections.tasks ? "" : "transform rotate-180"}`} />
                </div>
                {!collapsedSections.tasks && (
                  <div className="p-5 pt-3 animate-fadeIn flex flex-col sm:flex-row items-center justify-between gap-8">
                    <div className="h-56 flex-1 flex items-center justify-center relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={taskStatusData}
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={80}
                            paddingAngle={2}
                            dataKey="value"
                          >
                            {taskStatusData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="absolute flex flex-col items-center justify-center">
                        <div className="text-3xl font-bold text-foreground">60</div>
                        <div className="text-[10px] text-muted-foreground uppercase font-bold">Total Tasks</div>
                      </div>
                    </div>
                    <div className="flex-1 space-y-3">
                      {taskStatusData.map((item) => (
                        <div key={item.name} className="flex items-center justify-between border-b border-border/20 pb-1.5">
                          <div className="flex items-center gap-2">
                            <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                            <span className="text-xs text-muted-foreground">{item.name}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-semibold text-foreground">{item.count}</span>
                            <span className="text-xs text-muted-foreground">({item.value}%)</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>

              {/* Milestones */}
              <section id="sec-milestones" className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden transition-all duration-300">
                <div 
                  className="flex items-center justify-between p-5 cursor-pointer select-none hover:bg-white/[0.01] transition border-b border-border/20"
                  onClick={() => setCollapsedSections(prev => ({ ...prev, milestones: !prev.milestones }))}
                >
                  <h3 className="font-semibold text-sm text-foreground flex items-center gap-2">
                    <span>🏁</span> Project Milestones Progress
                  </h3>
                  <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${collapsedSections.milestones ? "" : "transform rotate-180"}`} />
                </div>
                {!collapsedSections.milestones && (
                  <div className="p-5 pt-3 animate-fadeIn space-y-4">
                    {milestones.map((milestone, idx) => (
                      <div key={idx} className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
                        <div className="mt-1">
                          {milestone.status === "completed" ? (
                            <div className="h-8 w-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                              <CheckCircle className="h-4 w-4 text-emerald-500" />
                            </div>
                          ) : milestone.status === "in-progress" ? (
                            <div className="h-8 w-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                              <Activity className="h-4 w-4 text-amber-500" />
                            </div>
                          ) : (
                            <div className="h-8 w-8 rounded-lg bg-secondary border border-border flex items-center justify-center">
                              <Flag className="h-4 w-4 text-muted-foreground" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="text-sm font-semibold text-foreground">{milestone.name}</h4>
                            <span className="text-xs font-bold text-muted-foreground">{milestone.progress}%</span>
                          </div>
                          <p className="text-xs text-muted-foreground mb-2">{milestone.description}</p>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary mb-2">
                            <div
                              className={`h-full rounded-full ${
                                milestone.status === "completed" ? "bg-emerald-500" : milestone.status === "in-progress" ? "bg-amber-500" : "bg-gray-500"
                              }`}
                              style={{ width: `${milestone.progress}%` }}
                            />
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            <span>{milestone.dueDate}</span>
                            {milestone.progress === 100 && (
                              <span className="ml-auto px-2 py-0.5 rounded text-[10px] font-semibold border bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                                100%
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* AI Infrastructure */}
              <section id="sec-infra" className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden transition-all duration-300">
                <div 
                  className="flex items-center justify-between p-5 cursor-pointer select-none hover:bg-white/[0.01] transition border-b border-border/20"
                  onClick={() => setCollapsedSections(prev => ({ ...prev, infra: !prev.infra }))}
                >
                  <h3 className="font-semibold text-sm text-foreground flex items-center gap-2">
                    <span>🤖</span> AI Infrastructure Telemetry
                  </h3>
                  <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${collapsedSections.infra ? "" : "transform rotate-180"}`} />
                </div>
                {!collapsedSections.infra && (
                  <div className="p-1.5 animate-fadeIn">
                    <AiInfraSection projectId={projectId} />
                  </div>
                )}
              </section>

              {/* Top Risks */}
              <section id="sec-risks" className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden transition-all duration-300">
                <div 
                  className="flex items-center justify-between p-5 cursor-pointer select-none hover:bg-white/[0.01] transition border-b border-border/20"
                  onClick={() => setCollapsedSections(prev => ({ ...prev, risks: !prev.risks }))}
                >
                  <h3 className="font-semibold text-sm text-foreground flex items-center gap-2">
                    <span>⚠️</span> Top Project Risks
                  </h3>
                  <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${collapsedSections.risks ? "" : "transform rotate-180"}`} />
                </div>
                {!collapsedSections.risks && (
                  <div className="p-5 pt-3 animate-fadeIn space-y-3">
                    {topRisks.map((risk, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 rounded-lg border border-border bg-secondary/30 hover:bg-secondary/50 transition">
                        <div className={`mt-0.5 p-2 rounded-lg ${risk.badge}`}>
                          <AlertTriangle className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-foreground mb-1">{risk.title}</p>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${risk.badge}`}>
                              {risk.severity}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* LARA AI Copilot Panel */}
              <section className="rounded-xl border border-primary/25 bg-card p-5 shadow-[0_0_20px_rgba(92,225,230,0.05)] glass-card space-y-4">
                <div className="flex items-center justify-between border-b border-border/40 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                      Lara AI Copilot
                    </span>
                  </div>
                  <button 
                    onClick={() => setCopilotResponses("")}
                    className="text-[9px] hover:text-primary text-muted-foreground transition font-semibold"
                  >
                    Reset
                  </button>
                </div>

                {copilotResponses ? (
                  <div className="space-y-3">
                    <div className="text-xs text-muted-foreground bg-[#07090e]/60 border border-border/40 p-2.5 rounded-lg space-y-1.5 animate-fadeIn">
                      <p className="font-semibold text-primary">Q: {copilotQuery}</p>
                      <p className="text-foreground leading-relaxed font-semibold">{copilotResponses}</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-foreground">Predictive Health Assessment</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Milestone delivery is projected at <strong>94% probability</strong>. Detected potential GPU cluster scaling constraints next sprint.
                    </p>
                  </div>
                )}

                {copilotLoading && (
                  <div className="flex items-center justify-center py-2 gap-2 text-xs text-primary font-bold animate-[pulse_1.5s_infinite]">
                    <span className="h-2 w-2 rounded-full bg-primary animate-ping" />
                    Lara is thinking...
                  </div>
                )}

                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase">Ask AI Commands</span>
                  <div className="flex flex-wrap gap-1.5">
                    {["Explain Delay", "Summarize Risks", "Predict completion", "Generate Report"].map((c) => (
                      <button
                        key={c}
                        onClick={() => handleCopilotQuery(c)}
                        className="px-2 py-1 rounded bg-[#07090e]/80 border border-border/60 text-[9.5px] font-bold text-muted-foreground hover:text-primary hover:border-primary/45 transition cursor-pointer"
                      >
                        {c === "Explain Delay" ? "📊 Explain Delay" :
                         c === "Summarize Risks" ? "⚠️ Summarize Risks" :
                         c === "Predict completion" ? "🔮 Predict Completion" : "📄 Generate Report"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative mt-2">
                  <input
                    type="text"
                    placeholder="Ask Lara AI to write a query, check pipeline..."
                    className="w-full text-xs bg-[#07090e]/80 border border-border rounded-lg pl-3 pr-8 py-2 text-foreground outline-none focus:border-primary/60 transition"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && e.currentTarget.value.trim()) {
                        handleCopilotQuery(e.currentTarget.value);
                        e.currentTarget.value = "";
                      }
                    }}
                  />
                  <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[9px] text-muted-foreground bg-white/5 border border-white/10 px-1 rounded font-mono">
                    ⏎
                  </span>
                </div>
              </section>

              {/* Development Integration Reference Card */}
              <section className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-border/40 pb-2.5">
                  <h3 className="font-semibold text-xs text-foreground uppercase tracking-wider flex items-center gap-2">
                    <span>🐙</span> Development Sync
                  </h3>
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-muted-foreground block mb-0.5">Connected Repository</span>
                    <span className="font-semibold text-foreground text-xs">
                      Lara-Tech/AI-Platform
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-muted-foreground block mb-0.5">Branch</span>
                      <span className="font-semibold text-foreground font-mono">main</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block mb-0.5">Open PRs</span>
                      <span className="font-semibold text-foreground">12 active</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground block mb-0.5">Latest Commit</span>
                    <span className="font-mono text-[11px] text-foreground">
                      a4f8d92 <span className="text-muted-foreground font-sans">• 2h ago</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-border/40 mt-1">
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      View Repository ↗
                    </a>
                    <button
                      onClick={() => {
                        setActiveTab("Integrations");
                        setShowAllSettings(false);
                      }}
                      className="text-muted-foreground hover:text-primary hover:underline transition font-semibold cursor-pointer"
                    >
                      Manage Integrations →
                    </button>
                  </div>
                </div>
              </section>

              {/* Project Details */}
              <section className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden transition-all duration-300">
                <div 
                  className="flex items-center justify-between p-5 cursor-pointer select-none hover:bg-white/[0.01] transition border-b border-border/20"
                  onClick={() => setCollapsedSections(prev => ({ ...prev, details: !prev.details }))}
                >
                  <h3 className="font-semibold text-sm text-foreground flex items-center gap-2">
                    <span>📄</span> Project Details
                  </h3>
                  <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${collapsedSections.details ? "" : "transform rotate-180"}`} />
                </div>
                {!collapsedSections.details && (
                  <div className="p-5 pt-3 animate-fadeIn space-y-3 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Project ID</span>
                      <span className="font-semibold text-foreground">PB-2025-001</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Program</span>
                      <span className="font-semibold text-foreground">AI Transformation</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Start Date</span>
                      <span className="font-semibold text-foreground">Jan 10, 2025</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">End Date</span>
                      <span className="font-semibold text-foreground">Jun 30, 2025</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Budget</span>
                      <span className="font-semibold text-foreground">$500,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Owner</span>
                      <div className="flex items-center gap-1.5">
                        <div className="h-4 w-4 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-[8px] font-bold text-white">
                          JD
                        </div>
                        <span className="font-semibold text-foreground">John Doe</span>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-border">
                      <h4 className="text-xs font-semibold text-foreground mb-3">Description</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Modernize our existing AI platform to improve scalability, performance, and observability, while
                        reducing operational costs.
                      </p>
                    </div>
                  </div>
                )}
              </section>

              {/* Recent Activity */}
              <section className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden transition-all duration-300">
                <div 
                  className="flex items-center justify-between p-5 cursor-pointer select-none hover:bg-white/[0.01] transition border-b border-border/20"
                  onClick={() => setCollapsedSections(prev => ({ ...prev, activity: !prev.activity }))}
                >
                  <h3 className="font-semibold text-sm text-foreground flex items-center gap-2">
                    <span>⏱️</span> Recent Activity
                  </h3>
                  <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${collapsedSections.activity ? "" : "transform rotate-180"}`} />
                </div>
                {!collapsedSections.activity && (
                  <div className="p-5 pt-3 animate-fadeIn space-y-4">
                    {recentActivity.map((activity, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="h-7 w-7 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                          {activity.initials}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-foreground">
                            <span className="font-semibold">{activity.user}</span>{" "}
                            <span className="text-muted-foreground">{activity.action}</span>
                          </p>
                          <p className="text-xs text-muted-foreground truncate">{activity.detail}</p>
                          <span className="text-[10px] text-muted-foreground">{activity.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Key Documents */}
              <section className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden transition-all duration-300">
                <div 
                  className="flex items-center justify-between p-5 cursor-pointer select-none hover:bg-white/[0.01] transition border-b border-border/20"
                  onClick={() => setCollapsedSections(prev => ({ ...prev, documents: !prev.documents }))}
                >
                  <h3 className="font-semibold text-sm text-foreground flex items-center gap-2">
                    <span>📂</span> Key Documents
                  </h3>
                  <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${collapsedSections.documents ? "" : "transform rotate-180"}`} />
                </div>
                {!collapsedSections.documents && (
                  <div className="p-5 pt-3 animate-fadeIn space-y-3">
                    {keyDocuments.map((doc, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 transition group cursor-pointer">
                        <div className={`h-8 w-8 rounded-lg bg-secondary border border-border flex items-center justify-center shrink-0 ${doc.color}`}>
                          <doc.icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-foreground truncate group-hover:text-primary transition">{doc.name}</p>
                          <p className="text-[10px] text-muted-foreground">
                            {doc.type} • {doc.size}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                          <button className="p-1 rounded hover:bg-card">
                            <Eye className="h-3.5 w-3.5 text-muted-foreground" />
                          </button>
                          <button className="p-1 rounded hover:bg-card">
                            <Download className="h-3.5 w-3.5 text-muted-foreground" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
        </div>
      )}

      {/* Tasks Tab */}
      {activeTab === "Tasks" && (
        <div className="space-y-6">
          {/* Priority Task Telemetry Banner Alert */}
          <div className="rounded-xl border border-rose-500/25 bg-rose-500/10 p-4 flex items-start gap-3 shadow-md animate-fadeIn">
            <AlertTriangle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wide">High Priority Telemetry Blockers Detected</h4>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Telemetry pathways indicate UAT and code coverage validation are blocked on the GPU validation test cluster. Active H100 cluster allocation is recommended.
              </p>
            </div>
            <button
              onClick={() => {
                setActiveTab("Overview");
                handleCopilotQuery("Explain Delay");
              }}
              className="px-3 py-1.5 rounded bg-rose-500 hover:bg-rose-600 text-white text-[11px] font-bold transition whitespace-nowrap cursor-pointer"
            >
              Ask Lara Copilot
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card text-sm hover:bg-secondary">
                <Filter className="h-4 w-4" />
                Filter
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card text-sm hover:bg-secondary">
                <Search className="h-4 w-4" />
                Search
              </button>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-black text-sm font-semibold hover:bg-primary/90">
              <Plus className="h-4 w-4" />
              Add Task
            </button>
          </div>

          <section className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="border-b border-border bg-secondary/30">
                <tr className="text-left text-xs font-semibold text-muted-foreground">
                  <th className="px-6 py-4">Task ID</th>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Assignee</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Priority</th>
                  <th className="px-6 py-4">Due Date</th>
                  <th className="px-6 py-4">Progress</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id} className="border-b border-border hover:bg-secondary/20 transition">
                    <td className="px-6 py-4 text-sm font-medium text-foreground">{task.id}</td>
                    <td className="px-6 py-4 text-sm text-foreground">{task.name}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{task.assignee}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${getTaskStatusClass(task.status)}`}>
                        {task.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${getTaskPriorityClass(task.priority)}`}>
                        {task.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{task.dueDate}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${task.progress}%` }} />
                        </div>
                        <span className="text-xs text-muted-foreground">{task.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button className="p-2 hover:bg-secondary rounded-lg transition">
                        <MoreVertical className="h-4 w-4 text-muted-foreground" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      )}

      {/* Milestones Tab */}
      {activeTab === "Milestones" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Project Milestones</h2>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-black text-sm font-semibold hover:bg-primary/90">
              <Plus className="h-4 w-4" />
              Add Milestone
            </button>
          </div>

          <div className="space-y-4">
            {milestones.map((milestone, idx) => (
              <section key={idx} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    {milestone.status === "completed" ? (
                      <div className="h-12 w-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                        <CheckCircle className="h-6 w-6 text-emerald-500" />
                      </div>
                    ) : milestone.status === "in-progress" ? (
                      <div className="h-12 w-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                        <Activity className="h-6 w-6 text-amber-500" />
                      </div>
                    ) : (
                      <div className="h-12 w-12 rounded-xl bg-secondary border border-border flex items-center justify-center">
                        <Flag className="h-6 w-6 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-base font-semibold text-foreground">{milestone.name}</h3>
                      <span className="text-sm font-bold text-muted-foreground">{milestone.progress}%</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">{milestone.description}</p>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-secondary mb-3">
                      <div
                        className={`h-full rounded-full ${milestone.status === "completed" ? "bg-emerald-500" : milestone.status === "in-progress" ? "bg-amber-500" : "bg-gray-500"
                          }`}
                        style={{ width: `${milestone.progress}%` }}
                      />
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Due: {milestone.dueDate}</span>
                      </div>
                      {milestone.progress === 100 && (
                        <span className="px-3 py-1 rounded text-xs font-semibold border bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                          Completed
                        </span>
                      )}
                      <button className="ml-auto flex items-center gap-2 px-3 py-1 rounded-lg border border-border bg-card text-sm hover:bg-secondary">
                        <Edit className="h-3.5 w-3.5" />
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {/* Documents Tab */}
      {activeTab === "Documents" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-card text-xs hover:bg-secondary cursor-pointer">
                  <Filter className="h-3.5 w-3.5" /> Filter
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-card text-xs hover:bg-secondary cursor-pointer">
                  <Search className="h-3.5 w-3.5" /> Search
                </button>
              </div>
              <button className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-primary hover:bg-primary/95 text-black text-xs font-bold transition cursor-pointer">
                <Upload className="h-3.5 w-3.5" /> Upload Document
              </button>
            </div>

            <section className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="border-b border-border bg-[#07090e]/80">
                  <tr className="text-left text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    <th className="px-5 py-3">Document Name</th>
                    <th className="px-5 py-3">Source & Sync</th>
                    <th className="px-5 py-3">Size</th>
                    <th className="px-5 py-3">Linked Assets</th>
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {keyDocuments.map((doc, idx) => {
                    const source = idx === 0 ? "GitHub Repo" : idx === 1 ? "SharePoint" : idx === 2 ? "OneDrive" : "Confluence";
                    const lastSynced = idx === 0 ? "synced 4m ago" : idx === 1 ? "synced 1h ago" : "synced yesterday";
                    const linkedAsset = idx === 0 ? "PR #244" : idx === 1 ? "Issue #18" : idx === 2 ? "Sprint 4" : "N/A";

                    return (
                      <tr key={idx} className="border-b border-border/60 hover:bg-white/[0.015] transition duration-200">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className={`h-8 w-8 rounded-lg bg-secondary border border-border flex items-center justify-center ${doc.color}`}>
                              <doc.icon className="h-4.5 w-4.5" />
                            </div>
                            <div>
                              <span className="text-xs font-semibold text-foreground block">{doc.name}</span>
                              <span className="text-[9.5px] text-muted-foreground">Uploaded {doc.uploadDate}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex flex-col">
                            <span className="text-xs font-medium text-foreground">{source}</span>
                            <span className="text-[9.5px] text-muted-foreground flex items-center gap-1.5">
                              <span className="h-1 w-1 rounded-full bg-emerald-400 animate-pulse" />
                              {lastSynced}
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-xs text-muted-foreground">{doc.size}</td>
                        <td className="px-5 py-3.5">
                          <span className="rounded bg-white/5 border border-white/10 px-2 py-0.5 text-[10px] font-mono text-foreground whitespace-nowrap">
                            {linkedAsset}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center justify-end gap-1.5">
                            <button className="p-1.5 hover:bg-secondary rounded-md transition text-muted-foreground hover:text-foreground cursor-pointer">
                              <Eye className="h-3.5 w-3.5" />
                            </button>
                            <button className="p-1.5 hover:bg-secondary rounded-md transition text-muted-foreground hover:text-foreground cursor-pointer">
                              <Download className="h-3.5 w-3.5" />
                            </button>
                            <button className="p-1.5 hover:bg-secondary rounded-md transition text-muted-foreground hover:text-foreground cursor-pointer">
                              <MoreVertical className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>
          </div>

          <div className="lg:col-span-1">
            <section className="rounded-xl border border-primary/25 bg-card p-5 shadow-[0_0_20px_rgba(92,225,230,0.04)] glass-card space-y-4">
              <div className="flex items-center gap-2 border-b border-border/40 pb-3">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                <h4 className="text-xs font-bold text-primary uppercase tracking-wider">AI Document Cockpit</h4>
              </div>

              <div>
                <h5 className="text-sm font-bold text-foreground">Architecture Diagram v2.1</h5>
                <span className="mt-1 inline-flex items-center rounded-full bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 text-[9px] font-bold text-emerald-400">
                  Approved
                </span>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">AI Summary</span>
                <p className="text-xs text-muted-foreground leading-relaxed bg-[#07090e]/50 border border-border/40 p-2.5 rounded-lg">
                  Detailed technical blueprint outlining GCP BigQuery structures, Iceberg REST catalog federations, and data ingestion pipeline models for the Lara core platform.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Linked Features</span>
                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded bg-white/5 border border-white/10 px-2 py-0.5 text-[10px] text-foreground">
                    ⚡ Ingestion Core
                  </span>
                  <span className="rounded bg-white/5 border border-white/10 px-2 py-0.5 text-[10px] text-foreground">
                    📊 BigQuery ML
                  </span>
                </div>
              </div>

              <div className="space-y-2 border-t border-border/40 pt-3">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Version History</span>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between items-start">
                    <span className="font-semibold text-foreground">v2.1 (Current)</span>
                    <span className="text-muted-foreground text-[10px]">Today</span>
                  </div>
                  <p className="text-muted-foreground text-[10px] pl-2 border-l border-border/50">
                    Added Cloud Storage cache sync by Michael Brown
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* Risks Tab */}
      {activeTab === "Risks" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Project Risks</h2>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-black text-sm font-semibold hover:bg-primary/90">
              <Plus className="h-4 w-4" />
              Add Risk
            </button>
          </div>

          <div className="grid gap-4">
            {topRisks.map((risk, idx) => (
              <section key={idx} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className={`mt-1 p-3 rounded-xl ${risk.badge}`}>
                    <AlertTriangle className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-base font-semibold text-foreground">{risk.title}</h3>
                      <span className={`px-3 py-1 rounded text-xs font-semibold border ${risk.badge}`}>
                        {risk.severity}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 mt-4">
                      <div className="text-sm text-muted-foreground">
                        <span className="font-medium">Impact:</span> {risk.severity}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <span className="font-medium">Probability:</span> {risk.level}
                      </div>
                      <button className="ml-auto flex items-center gap-2 px-3 py-1 rounded-lg border border-border bg-card text-sm hover:bg-secondary">
                        <Edit className="h-3.5 w-3.5" />
                        Edit
                      </button>
                      <button className="flex items-center gap-2 px-3 py-1 rounded-lg border border-border bg-card text-sm hover:bg-secondary text-rose-500">
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {/* Issues Tab */}
      {activeTab === "Issues" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card text-sm hover:bg-secondary">
                <Filter className="h-4 w-4" />
                Filter
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card text-sm hover:bg-secondary">
                <Search className="h-4 w-4" />
                Search
              </button>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-black text-sm font-semibold hover:bg-primary/90">
              <Plus className="h-4 w-4" />
              Report Issue
            </button>
          </div>

          <section className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="border-b border-border bg-secondary/30">
                <tr className="text-left text-xs font-semibold text-muted-foreground">
                  <th className="px-6 py-4">Issue ID</th>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Priority</th>
                  <th className="px-6 py-4">Assignee</th>
                  <th className="px-6 py-4">Created Date</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {issues.map((issue) => (
                  <tr key={issue.id} className="border-b border-border hover:bg-secondary/20 transition">
                    <td className="px-6 py-4 text-sm font-medium text-foreground">{issue.id}</td>
                    <td className="px-6 py-4 text-sm text-foreground">{issue.title}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${getIssueStatusClass(issue.status)}`}>
                        {issue.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${getIssuePriorityClass(issue.priority)}`}>
                        {issue.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{issue.assignee}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{issue.createdDate}</td>
                    <td className="px-6 py-4">
                      <button className="p-2 hover:bg-secondary rounded-lg transition">
                        <MoreVertical className="h-4 w-4 text-muted-foreground" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      )}

      {/* Reports Tab */}
      {activeTab === "Reports" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Project Reports</h2>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-black text-sm font-semibold hover:bg-primary/90">
              <Plus className="h-4 w-4" />
              Generate Report
            </button>
          </div>

          <section className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="border-b border-border bg-secondary/30">
                <tr className="text-left text-xs font-semibold text-muted-foreground">
                  <th className="px-6 py-4">Report Name</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Generated Date</th>
                  <th className="px-6 py-4">Generated By</th>
                  <th className="px-6 py-4">Size</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report, idx) => (
                  <tr key={idx} className="border-b border-border hover:bg-secondary/20 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                          <FileBarChart2 className="h-5 w-5 text-primary" />
                        </div>
                        <span className="text-sm font-medium text-foreground">{report.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{report.type}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{report.generatedDate}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{report.generatedBy}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{report.size}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-secondary rounded-lg transition">
                          <Eye className="h-4 w-4 text-muted-foreground" />
                        </button>
                        <button className="p-2 hover:bg-secondary rounded-lg transition">
                          <Download className="h-4 w-4 text-muted-foreground" />
                        </button>
                        <button className="p-2 hover:bg-secondary rounded-lg transition">
                          <Share2 className="h-4 w-4 text-muted-foreground" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      )}

      {/* Team Tab */}
      {activeTab === "Team" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Team Members</h2>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-black text-sm font-semibold hover:bg-primary/90">
              <Plus className="h-4 w-4" />
              Add Member
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, idx) => (
              <section key={idx} className="rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition">
                <div className="flex items-start gap-4">
                  <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white font-bold text-lg shrink-0`}>
                    {member.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-foreground truncate">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span className="truncate">{member.email}</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-border">
                    <div className="text-center">
                      <div className="text-lg font-bold text-foreground">{member.tasksCount}</div>
                      <div className="text-xs text-muted-foreground">Tasks</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-foreground">{member.hoursLogged}</div>
                      <div className="text-xs text-muted-foreground">Hours</div>
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {/* Integrations Tab */}
      {activeTab === "Integrations" && (
        <div className="space-y-6">
          <h2 className="text-lg font-semibold text-foreground">Project Integrations</h2>

          <div className="space-y-6">
            {/* General Settings and Permissions (Only shown if showAllSettings is true) */}
            {showAllSettings && (
              <section className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-6 animate-fadeIn">
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-4">General Settings</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Project Name</label>
                      <input type="text" defaultValue="AI Platform Modernization" className="w-full px-4 py-2 rounded-lg border border-border bg-secondary text-foreground" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Description</label>
                      <textarea rows={3} className="w-full px-4 py-2 rounded-lg border border-border bg-secondary text-foreground" defaultValue="Modernize our existing AI platform to improve scalability, performance, and observability, while reducing operational costs." />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Start Date</label>
                        <input type="date" defaultValue="2025-01-10" className="w-full px-4 py-2 rounded-lg border border-border bg-secondary text-foreground" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">End Date</label>
                        <input type="date" defaultValue="2025-06-30" className="w-full px-4 py-2 rounded-lg border border-border bg-secondary text-foreground" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="text-sm font-semibold text-foreground mb-4">Permissions</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Shield className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <div className="text-sm font-medium text-foreground">Public Access</div>
                          <div className="text-xs text-muted-foreground">Anyone can view this project</div>
                        </div>
                      </div>
                      <button className="px-3 py-1 rounded-lg border border-border bg-secondary text-sm hover:bg-secondary/70">
                        Disabled
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Lock className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <div className="text-sm font-medium text-foreground">Team Only</div>
                          <div className="text-xs text-muted-foreground">Only team members can edit</div>
                        </div>
                      </div>
                      <button className="px-3 py-1 rounded-lg bg-primary text-black text-sm font-semibold">
                        Enabled
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Integrations Panel (Shown by default) */}
            <section className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-1">Integrations</h3>
                <p className="text-xs text-muted-foreground mb-4">
                  Connect external developer platforms and configure live telemetry pipelines.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 border border-border/60 bg-[#07090e]/40 p-4 rounded-xl">
                  {/* Integration Selection Subtabs */}
                  <div className="space-y-1 md:col-span-1 border-r border-border/40 pr-3">
                    {["GitHub", "Azure DevOps", "Jira", "Slack", "Teams"].map((integ) => (
                      <button
                        key={integ}
                        onClick={() => setSelectedIntegration(integ)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-2 ${
                          selectedIntegration === integ
                            ? "bg-primary/10 text-primary border border-primary/20"
                            : "text-muted-foreground hover:text-foreground hover:bg-white/5 border border-transparent"
                        }`}
                      >
                        {integ === "GitHub" ? "🐙 GitHub" :
                         integ === "Azure DevOps" ? "☁️ Azure DevOps" :
                         integ === "Jira" ? "🎫 Jira" :
                         integ === "Slack" ? "💬 Slack" : "👥 Teams"}
                      </button>
                    ))}
                  </div>

                  {/* Configuration Panel */}
                  <div className="md:col-span-3 space-y-4">
                    {selectedIntegration === "GitHub" && (
                      <div className="space-y-3.5 animate-fadeIn">
                        <div className="flex justify-between items-center pb-2 border-b border-border/40">
                          <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">GitHub Integration Settings</h4>
                          <span className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-full">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Connected
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                          <div>
                            <label className="block text-muted-foreground mb-1">Organization</label>
                            <input type="text" defaultValue="Lara-Tech" className="w-full px-3 py-2 rounded-lg border border-border bg-[#07090e]/80 text-foreground outline-none focus:border-primary/50 transition font-medium" />
                          </div>
                          <div>
                            <label className="block text-muted-foreground mb-1">Repository URL</label>
                            <input type="text" defaultValue="https://github.com/Lara-Tech/AI-Platform" className="w-full px-3 py-2 rounded-lg border border-border bg-[#07090e]/80 text-foreground outline-none focus:border-primary/50 transition font-medium" />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                          <div>
                            <label className="block text-muted-foreground mb-1">Default Branch</label>
                            <input type="text" defaultValue="main" className="w-full px-3 py-2 rounded-lg border border-border bg-[#07090e]/80 text-foreground outline-none focus:border-primary/50 transition font-medium" />
                          </div>
                          <div>
                            <label className="block text-muted-foreground mb-1">Personal Access Token / App Identity</label>
                            <input type="password" defaultValue="ghp_************************************" className="w-full px-3 py-2 rounded-lg border border-border bg-[#07090e]/80 text-foreground outline-none focus:border-primary/50 transition font-medium" />
                          </div>
                        </div>

                        <div className="flex items-center justify-between py-2 border-t border-border/40 mt-3 text-xs">
                          <div>
                            <span className="font-semibold text-foreground block">Webhook Status</span>
                            <span className="text-[10px] text-muted-foreground">Sync triggers active on Commit & PR events</span>
                          </div>
                          <span className="text-[10px] font-mono text-muted-foreground bg-white/5 border border-white/10 px-2 py-0.5 rounded">Active</span>
                        </div>

                        <div className="flex items-center justify-between py-2 text-xs">
                          <div>
                            <span className="font-semibold text-foreground block">Auto-Sync Repository</span>
                            <span className="text-[10px] text-muted-foreground">Import live commit history and check open pull request levels</span>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" defaultChecked className="sr-only peer" />
                            <div className="w-8 h-4 bg-secondary peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-primary"></div>
                          </label>
                        </div>

                        <div className="flex justify-end gap-2 pt-3 border-t border-border/40">
                          <button className="px-3 py-1.5 rounded bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold transition cursor-pointer">
                            Disconnect Repo
                          </button>
                          <button className="px-3 py-1.5 rounded bg-primary hover:bg-primary/95 text-black text-xs font-bold transition cursor-pointer">
                            Save Connection
                          </button>
                        </div>
                      </div>
                    )}

                    {selectedIntegration !== "GitHub" && (
                      <div className="flex flex-col items-center justify-center py-8 text-center animate-fadeIn">
                        <div className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-lg mb-2">
                          🔌
                        </div>
                        <h5 className="text-xs font-semibold text-foreground mb-1">Configure {selectedIntegration}</h5>
                        <p className="text-[11px] text-muted-foreground max-w-xs leading-relaxed">
                          Connect your {selectedIntegration} account to import live telemetry status, issues lists, or notifications logs.
                        </p>
                        <button className="mt-3 px-3 py-1.5 rounded bg-[#07090e]/80 border border-primary/20 hover:border-primary/40 text-primary text-xs font-semibold transition cursor-pointer">
                          Configure Integration →
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Danger Zone (Only shown if showAllSettings is true) */}
            {showAllSettings && (
              <section className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-3 animate-fadeIn">
                <h3 className="text-sm font-semibold text-foreground mb-1 text-rose-500">Danger Zone</h3>
                <div className="space-y-3">
                  <button className="w-full px-4 py-2 rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-500 text-sm font-medium hover:bg-rose-500/20 cursor-pointer">
                    Archive Project
                  </button>
                  <button className="w-full px-4 py-2 rounded-lg border border-rose-500 bg-rose-500 text-white text-sm font-semibold hover:bg-rose-600 cursor-pointer">
                    Delete Project
                  </button>
                </div>
              </section>
            )}
          </div>
        </div>
      )}
    </WorkspacePage>
  );
}
