import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo, useEffect } from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  FolderKanban,
  CheckSquare,
  AlertOctagon,
  Calendar,
  Sparkles,
  ChevronDown,
  ChevronRight,
  MoreHorizontal,
  X,
  Plus,
  RotateCcw,
  Share2,
  Clock,
  AlertTriangle,
  DollarSign,
  Info,
  CheckCircle,
  Activity,
  User,
  Users
} from "lucide-react";
import { WorkspacePage, StatCard } from "@/components/workspace-page";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
  head: () => ({
    meta: [
      { title: "Dashboard — Lara" },
      {
        name: "description",
        content: "Overview of your projects, tasks, risks and decisions in Lara.",
      },
    ],
  }),
});

// Mock timeline data for line chart (Project Progress Overview)
const progressData = [
  { date: "May 1", Alpha: 20, Beta: 15, Gamma: 35, Delta: 10 },
  { date: "May 8", Alpha: 42, Beta: 30, Gamma: 43, Delta: 18 },
  { date: "May 15", Alpha: 58, Beta: 48, Gamma: 52, Delta: 26 },
  { date: "May 22", Alpha: 69, Beta: 57, Gamma: 64, Delta: 35 },
  { date: "May 29", Alpha: 78, Beta: 65, Gamma: 72, Delta: 48 },
];

const upcomingEvents = [
  {
    title: "Project Steering Committee",
    project: "AI Platform Modernization",
    time: "10:00 AM - 11:00 AM",
    month: "MAY",
    day: "20"
  },
  {
    title: "Sprint Planning",
    project: "Cloud Migration Program",
    time: "02:00 PM - 03:00 PM",
    month: "MAY",
    day: "21"
  },
  {
    title: "Risk Review Meeting",
    project: "Cybersecurity Enhancement",
    time: "11:00 AM - 12:00 PM",
    month: "MAY",
    day: "22"
  },
  {
    title: "AI Model Evaluation",
    project: "AI Platform Modernization",
    time: "04:00 PM - 05:00 PM",
    month: "MAY",
    day: "23"
  },
  {
    title: "Retrospective Session",
    project: "Cybersecurity Enhancement",
    time: "09:30 AM - 10:30 AM",
    month: "MAY",
    day: "26"
  }
];

const topRisks = [
  { title: "Dependency delay in Payment Gateway", project: "Project Alpha", level: "High", color: "text-rose-500 bg-rose-500/10 border-rose-500/20" },
  { title: "Resource unavailability - UI Developer", project: "Project Beta", level: "Medium", color: "text-amber-500 bg-amber-500/10 border-amber-500/20" },
  { title: "Scope change in Reporting Module", project: "Project Gamma", level: "Medium", color: "text-amber-500 bg-amber-500/10 border-amber-500/20" },
  { title: "Third-party API instability", project: "Project Delta", level: "Low", color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" },
];

const recentProjects = [
  {
    name: "AI Platform Modernization",
    owner: "John Doe",
    status: "On Track",
    progress: 75,
    endDate: "Jun 30, 2025",
    color: "bg-emerald-500",
    pillTone: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
  },
  {
    name: "Cloud Migration Program",
    owner: "Michael Brown",
    status: "At Risk",
    progress: 48,
    endDate: "Aug 20, 2025",
    color: "bg-amber-500",
    pillTone: "bg-amber-500/10 text-amber-500 border-amber-500/20"
  },
  {
    name: "Cybersecurity Enhancement",
    owner: "Emily Davis",
    status: "Off Track",
    progress: 32,
    endDate: "May 25, 2025",
    color: "bg-rose-500",
    pillTone: "bg-rose-500/10 text-rose-500 border-rose-500/20",
    dateAlert: true
  },
  {
    name: "BI & Reporting Upgrade",
    owner: "David Wilson",
    status: "On Track",
    progress: 60,
    endDate: "Jul 15, 2025",
    color: "bg-emerald-500",
    pillTone: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
  },
  {
    name: "Mobile App Redesign",
    owner: "Sarah Johnson",
    status: "On Track",
    progress: 55,
    endDate: "Aug 10, 2025",
    color: "bg-emerald-500",
    pillTone: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
  }
];

const recentActivities = [
  {
    user: "Sarah Johnson",
    action: "updated task progress",
    subtext: "UI/UX Review in Mobile App Redesign",
    time: "2h ago",
    initials: "SJ"
  },
  {
    user: "Michael Brown",
    action: "uploaded a new document",
    subtext: "Architecture Diagram v2.1",
    time: "4h ago",
    initials: "MB"
  },
  {
    user: "Emily Davis",
    action: "created a new risk",
    subtext: "AI Model Performance Risk",
    time: "1d ago",
    initials: "ED"
  },
  {
    user: "David Wilson",
    action: "changed project status",
    subtext: "From At Risk to On Track",
    time: "1d ago",
    initials: "DW"
  },
  {
    user: "James Carter",
    action: "completed a milestone",
    subtext: "Phase 2 Delivery — Cloud Migration",
    time: "2d ago",
    initials: "JC"
  },
  {
    user: "Emma Lee",
    action: "assigned 3 tasks to team",
    subtext: "Cybersecurity Enhancement Sprint 4",
    time: "2d ago",
    initials: "EL"
  },
  {
    user: "Robert Smith",
    action: "left a comment on risk",
    subtext: "Third-party API instability — Project Delta",
    time: "3d ago",
    initials: "RS"
  }
];

const aiInsights = [
  { text: "3 projects are at risk of delay.", actionText: "View details", icon: AlertTriangle, color: "text-amber-500 bg-amber-500/10 border-amber-500/20" },
  { text: "23 tasks are overdue.", actionText: "Reassign or update priorities", icon: Clock, color: "text-rose-500 bg-rose-500/10 border-rose-500/20" },
  { text: "AI cost increased by 12% compared to last month.", icon: DollarSign, color: "text-primary bg-primary/10 border-primary/20" },
  { text: "Team Robert Smith is over-utilized.", actionText: "Consider rebalancing.", icon: Users, color: "text-rose-500 bg-rose-500/10 border-rose-500/20" },
  { text: "Budget utilization is at 91% — approaching limit.", actionText: "Review budget", icon: AlertOctagon, color: "text-amber-500 bg-amber-500/10 border-amber-500/20" },
  { text: "2 milestones are due within the next 7 days.", actionText: "View milestones", icon: Calendar, color: "text-info bg-info/10 border-info/20" },
  { text: "Sprint velocity is up 18% this week.", icon: Activity, color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" },
  { text: "Resource allocation efficiency dropped to 72%.", actionText: "Review assignments", icon: Users, color: "text-amber-500 bg-amber-500/10 border-amber-500/20" },
  { text: "5 decisions were logged without an owner assigned.", actionText: "Assign owners", icon: User, color: "text-rose-500 bg-rose-500/10 border-rose-500/20" },
];

const userProfiles: Record<string, {
  name: string;
  role: string;
  department: string;
  email: string;
  avatarColor: string;
  avatarUrl: string;
  projectsCount: number;
  tasksCompleted: number;
  overdueTasks: number;
  activeProjects: string[];
  skills: string[];
}> = {
  "John Doe": {
    name: "John Doe",
    role: "Project Manager",
    department: "Product Division",
    email: "john.doe@buildr.com",
    avatarColor: "from-amber-500 to-orange-600",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    projectsCount: 4,
    tasksCompleted: 142,
    overdueTasks: 2,
    activeProjects: ["AI Platform Modernization", "BI & Reporting Upgrade"],
    skills: ["Agile", "Scrum", "Product Strategy", "Risk Management"]
  },
  "Michael Brown": {
    name: "Michael Brown",
    role: "Lead Full-Stack Developer",
    department: "Engineering",
    email: "michael.brown@buildr.com",
    avatarColor: "from-blue-500 to-indigo-600",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80",
    projectsCount: 3,
    tasksCompleted: 289,
    overdueTasks: 5,
    activeProjects: ["Cloud Migration Program"],
    skills: ["React", "TypeScript", "Node.js", "AWS", "Docker"]
  },
  "Emily Davis": {
    name: "Emily Davis",
    role: "Senior UI/UX Designer",
    department: "Design System",
    email: "emily.davis@buildr.com",
    avatarColor: "from-pink-500 to-rose-600",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    projectsCount: 2,
    tasksCompleted: 98,
    overdueTasks: 0,
    activeProjects: ["Cybersecurity Enhancement"],
    skills: ["Figma", "User Research", "Wireframing", "Interaction Design"]
  },
  "David Wilson": {
    name: "David Wilson",
    role: "QA Automation Engineer",
    department: "Quality Assurance",
    email: "david.wilson@buildr.com",
    avatarColor: "from-purple-500 to-violet-600",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    projectsCount: 4,
    tasksCompleted: 215,
    overdueTasks: 1,
    activeProjects: ["BI & Reporting Upgrade"],
    skills: ["Selenium", "Playwright", "Jest", "CI/CD", "Performance Testing"]
  },
  "Sarah Johnson": {
    name: "Sarah Johnson",
    role: "Product Designer",
    department: "Design System",
    email: "sarah.johnson@buildr.com",
    avatarColor: "from-emerald-500 to-teal-600",
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    projectsCount: 3,
    tasksCompleted: 74,
    overdueTasks: 3,
    activeProjects: ["Mobile App Redesign"],
    skills: ["Mobile UI", "Prototyping", "Design Systems", "Usability Testing"]
  },
  "James Carter": {
    name: "James Carter",
    role: "Cloud Solutions Architect",
    department: "Engineering",
    email: "james.carter@buildr.com",
    avatarColor: "from-blue-600 to-cyan-500",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80",
    projectsCount: 2,
    tasksCompleted: 184,
    overdueTasks: 1,
    activeProjects: ["Cloud Migration Program"],
    skills: ["Cloud Architecture", "Kubernetes", "Terraform", "GCP", "Security"]
  },
  "Emma Lee": {
    name: "Emma Lee",
    role: "Senior Security Specialist",
    department: "Cybersecurity",
    email: "emma.lee@buildr.com",
    avatarColor: "from-red-500 to-orange-500",
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    projectsCount: 1,
    tasksCompleted: 156,
    overdueTasks: 0,
    activeProjects: ["Cybersecurity Enhancement"],
    skills: ["Pentesting", "IAM", "Network Security", "Compliance", "Threat Analysis"]
  },
  "Robert Smith": {
    name: "Robert Smith",
    role: "Principal Systems Engineer",
    department: "Infrastructure",
    email: "robert.smith@buildr.com",
    avatarColor: "from-teal-500 to-indigo-500",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    projectsCount: 3,
    tasksCompleted: 312,
    overdueTasks: 4,
    activeProjects: ["Cloud Migration Program", "Mobile App Redesign"],
    skills: ["Linux", "SRE", "Infrastructure as Code", "CI/CD", "Monitoring"]
  }
};

function DashboardPage() {
  const [projectFilter, setProjectFilter] = useState("All Projects");
  const [timeRangeFilter, setTimeRangeFilter] = useState("This Month");
  const [clientFilter, setClientFilter] = useState("All Clients");
  const [unitFilter, setUnitFilter] = useState("All");

  const [healthFilter, setHealthFilter] = useState("All Projects");
  const [taskFilter, setTaskFilter] = useState("This Week");

  const [selectedProfile, setSelectedProfile] = useState<string | null>(null);

  const [selectedDetails, setSelectedDetails] = useState<{
    title: string;
    subtitle: string;
    color: string;
    items: { name: string; desc: string; extra?: string }[];
  } | null>(null);

  // Dynamic calculations for Project Health Overview based on filter
  const healthData = useMemo(() => {
    if (healthFilter === "My Projects Only") {
      return {
        total: "6",
        items: [
          { label: "On Track", pct: 50, count: 3, color: "oklch(0.72 0.16 142)" }, // emerald green
          { label: "At Risk", pct: 33, count: 2, color: "oklch(0.86 0.17 92)" }, // yellow
          { label: "Off Track", pct: 17, count: 1, color: "oklch(0.55 0.15 20)" }, // red
          { label: "Not Started", pct: 0, count: 0, color: "oklch(0.72 0.10 265)" },
        ],
      };
    }
    if (healthFilter === "Urgent Projects") {
      return {
        total: "9",
        items: [
          { label: "At Risk", pct: 67, count: 6, color: "oklch(0.86 0.17 92)" },
          { label: "Off Track", pct: 33, count: 3, color: "oklch(0.55 0.15 20)" },
          { label: "Not Started", pct: 0, count: 0, color: "oklch(0.72 0.10 265)" },
        ],
      };
    }
    return {
      total: "24",
      items: [
        { label: "Healthy", pct: 33, count: 8, color: "oklch(0.72 0.16 142)" },
        { label: "At Risk", pct: 38, count: 9, color: "oklch(0.86 0.17 92)" },
        { label: "Critical", pct: 13, count: 3, color: "oklch(0.55 0.15 20)" },
        { label: "Not Started", pct: 16, count: 4, color: "oklch(0.72 0.10 265)" },
      ],
    };
  }, [healthFilter]);

  const tasksData = useMemo(() => {
    if (taskFilter === "This Month") {
      return {
        total: "412",
        items: [
          { label: "Completed", pct: 35, count: 144, color: "oklch(0.72 0.16 142)" },
          { label: "In Progress", pct: 40, count: 165, color: "oklch(0.68 0.14 220)" },
          { label: "Review", pct: 10, count: 41, color: "oklch(0.86 0.17 92)" },
          { label: "Not Started", pct: 15, count: 62, color: "oklch(0.72 0.10 265)" },
        ],
      };
    }
    if (taskFilter === "All Time") {
      return {
        total: "1,248",
        items: [
          { label: "Completed", pct: 25, count: 312, color: "oklch(0.72 0.16 142)" },
          { label: "In Progress", pct: 55, count: 684, color: "oklch(0.68 0.14 220)" },
          { label: "Review", pct: 10, count: 124, color: "oklch(0.86 0.17 92)" },
          { label: "Not Started", pct: 10, count: 128, color: "oklch(0.72 0.10 265)" },
        ],
      };
    }
    return {
      total: "128",
      items: [
        { label: "Completed", pct: 25, count: 32, color: "oklch(0.72 0.16 142)" },
        { label: "In Progress", pct: 55, count: 70, color: "oklch(0.68 0.14 220)" },
        { label: "Review", pct: 10, count: 13, color: "oklch(0.86 0.17 92)" },
        { label: "Not Started", pct: 10, count: 13, color: "oklch(0.72 0.10 265)" },
      ],
    };
  }, [taskFilter]);

  const handleSegmentClick = (chartTitle: string, segmentLabel: string) => {
    let color = "oklch(0.86 0.17 92)"; // Default yellow
    let title = "";
    let subtitle = "";
    let items: { name: string; desc: string; extra?: string }[] = [];

    if (chartTitle === "Project Health Overview") {
      subtitle = `${segmentLabel} Health`;
      title = `Projects currently marked as "${segmentLabel}"`;

      const item = healthData.items.find((i) => i.label === segmentLabel || (segmentLabel === "Healthy" && i.label === "Healthy") || (segmentLabel === "Critical" && i.label === "Critical"));
      if (item) color = item.color;

      if (segmentLabel === "Healthy" || segmentLabel === "On Track") {
        items = [
          {
            name: "Banking Assistant Chatbot",
            desc: "Digital Transformation | Intent classification and core APIs integration.",
            extra: "75% Progress",
          },
          {
            name: "WOM Lifecycle Platform",
            desc: "Client Project | Customer journey warranty database synchronization.",
            extra: "80% Progress",
          },
          {
            name: "Cloud Migrations Pipeline",
            desc: "Infrastructure | Transition legacy databases to high availability Spanner.",
            extra: "90% Progress",
          },
        ];
      } else if (segmentLabel === "At Risk") {
        items = [
          {
            name: "AI Advisory Platform",
            desc: "Internal Product | Tuning open-source models on case-study libraries.",
            extra: "60% Progress",
          },
          {
            name: "Benchmark Pipeline",
            desc: "R&D | Continuous integration test runners evaluating latency speeds.",
            extra: "55% Progress",
          },
        ];
      } else if (segmentLabel === "Critical" || segmentLabel === "Off Track") {
        items = [
          {
            name: "Ford Intelligent Insights",
            desc: "Analytics | EDGE device telematics aggregation. Pipeline latency is critical.",
            extra: "35% Progress",
          },
        ];
      } else {
        items = [
          {
            name: "Marketing Campaign Analytics",
            desc: "Marketing | Aggregate traffic source pixels and conversion attribution.",
            extra: "0% Progress",
          },
        ];
      }
    } else {
      subtitle = `Tasks: ${segmentLabel}`;
      title = `Active subtasks currently in "${segmentLabel}"`;

      const item = tasksData.items.find((i) => i.label === segmentLabel);
      if (item) color = item.color;

      if (segmentLabel === "Not Started") {
        items = [
          {
            name: "Task T-104: Conduct security vulnerability scan",
            desc: "Assigned to Husen A | Part of Banking Assistant Chatbot.",
            extra: "Urgent",
          },
        ];
      } else if (segmentLabel === "In Progress") {
        items = [
          {
            name: "Task T-122: Fine-tune open-source advisory model",
            desc: "Assigned to Anagha P | Part of AI Advisory Platform.",
            extra: "High",
          },
          {
            name: "Task T-131: Build dealer warranty synchronization triggers",
            desc: "Assigned to Jeenutha R | Part of WOM Lifecycle Platform.",
            extra: "Normal",
          },
        ];
      } else if (segmentLabel === "Review") {
        items = [
          {
            name: "Task T-128: Design system review and code check",
            desc: "Assigned to Mansur Javid | Part of UI foundation packages.",
            extra: "Under Review",
          },
        ];
      } else {
        items = [
          {
            name: "Task T-101: Define intent classification structure",
            desc: "Assigned to Mansur Javid | Part of Banking Assistant.",
            extra: "Completed",
          },
        ];
      }
    }

    setSelectedDetails({ title, subtitle, color, items });
  };

  return (
    <WorkspacePage
      activeLabel="Dashboard"
      title="Good morning, John! 👋"
      subtitle="Here's what's happening across your projects."
      onProfileClick={() => setSelectedProfile("John Doe")}
    >
      {/* Dynamic Filters Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl glass-card p-3.5 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          {/* Project Selector */}
          <div className="flex flex-col">
            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider pl-1 mb-1">Project</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.75 text-xs font-medium text-foreground transition hover:bg-secondary cursor-pointer min-w-[130px] justify-between">
                  <span>{projectFilter}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-popover border border-border rounded-lg p-1 text-xs min-w-[130px]">
                {["All Projects", "Project Alpha", "Project Beta", "Project Gamma", "Project Delta"].map((p) => (
                  <DropdownMenuItem key={p} onClick={() => setProjectFilter(p)} className="cursor-pointer hover:bg-secondary rounded px-2.5 py-1.5 transition text-foreground">
                    {p}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Time Range Selector */}
          <div className="flex flex-col">
            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider pl-1 mb-1">Time Range</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.75 text-xs font-medium text-foreground transition hover:bg-secondary cursor-pointer min-w-[120px] justify-between">
                  <span>{timeRangeFilter}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-popover border border-border rounded-lg p-1 text-xs min-w-[120px]">
                {["This Month", "Today", "This Week", "This Quarter", "This Year"].map((t) => (
                  <DropdownMenuItem key={t} onClick={() => setTimeRangeFilter(t)} className="cursor-pointer hover:bg-secondary rounded px-2.5 py-1.5 transition text-foreground">
                    {t}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Client Selector */}
          <div className="flex flex-col">
            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider pl-1 mb-1">Client</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.75 text-xs font-medium text-foreground transition hover:bg-secondary cursor-pointer min-w-[120px] justify-between">
                  <span>{clientFilter}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-popover border border-border rounded-lg p-1 text-xs min-w-[120px]">
                {["All Clients", "Client Alpha", "Client Beta", "Client Gamma"].map((c) => (
                  <DropdownMenuItem key={c} onClick={() => setClientFilter(c)} className="cursor-pointer hover:bg-secondary rounded px-2.5 py-1.5 transition text-foreground">
                    {c}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Business Unit Selector */}
          <div className="flex flex-col">
            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider pl-1 mb-1">Business Unit</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.75 text-xs font-medium text-foreground transition hover:bg-secondary cursor-pointer min-w-[90px] justify-between">
                  <span>{unitFilter}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-popover border border-border rounded-lg p-1 text-xs min-w-[90px]">
                {["All", "Unit A", "Unit B", "Unit C"].map((u) => (
                  <DropdownMenuItem key={u} onClick={() => setUnitFilter(u)} className="cursor-pointer hover:bg-secondary rounded px-2.5 py-1.5 transition text-foreground">
                    {u}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-2 mt-auto pt-2 sm:pt-0">
          <button className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition cursor-pointer">
            <svg className="h-3.5 w-3.5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c.132 0 .263 0 .393.007a7.5 7.5 0 0 0 7.92 12.446A9 9 0 1 1 12 2.992z" />
            </svg>
            Filters
          </button>
          <button className="rounded-lg border border-border bg-card p-2 text-muted-foreground hover:text-foreground transition cursor-pointer">
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition cursor-pointer">
            <Share2 className="h-3.5 w-3.5 text-muted-foreground" />
            Share
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-1.5 rounded-lg bg-primary text-black px-4 py-2 text-xs font-bold hover:bg-primary/95 transition cursor-pointer shadow-[0_0_12px_rgba(255,197,36,0.2)]">
                <Plus className="h-4 w-4" strokeWidth={2.5} />
                New Report
                <ChevronDown className="h-3 w-3 ml-0.5" strokeWidth={2.5} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-popover border border-border rounded-lg p-1 text-xs min-w-[130px]">
              {["Status Report", "Risk Analysis", "Milestone Summary"].map((item) => (
                <DropdownMenuItem key={item} className="cursor-pointer hover:bg-secondary rounded px-2.5 py-1.5 transition text-foreground">
                  {item}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Stats Cards Row (7 columns layout to make Card 1 span 2 columns and stand out) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-7 gap-3.5 sm:gap-4">
        {/* Overall Project Health (Primary KPI card, visually dominant) */}
        <div className="xl:col-span-2 rounded-2xl border border-[#5ce1e6]/30 bg-[#040812]/50 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.5),_0_0_20px_rgba(92, 225, 230, 0.08)] glass-card flex items-center justify-between hover:-translate-y-0.5 transition-all duration-300">
          <div className="min-w-0">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">Overall Project Health</span>
            <div className="flex items-baseline gap-1.5 mt-1.5">
              <span className="font-display text-2xl font-bold tracking-tight text-foreground">78%</span>
              <span className="text-[11px] font-bold text-emerald-500">Good</span>
            </div>
            <span className="text-[10px] font-medium text-emerald-500 flex items-center gap-0.5 mt-1">
              ▲ 8% <span className="text-muted-foreground">vs last month</span>
            </span>
          </div>
          {/* Progress Circle Visual */}
          <div className="relative h-11 w-11 shrink-0 ml-2">
            <svg viewBox="0 0 36 36" className="h-full w-full">
              <path className="text-foreground/8" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="text-emerald-500 drop-shadow-[0_0_4px_rgba(16,185,129,0.4)]" strokeWidth="3" strokeDasharray="78, 100" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <Activity className="h-4 w-4 text-emerald-500" />
            </div>
          </div>
        </div>

        {/* Total Projects */}
        <StatCard
          label="Total Projects"
          value="24"
          trend="▲ 3 new this month"
          trendTone="positive"
          Icon={FolderKanban}
          className="xl:col-span-1"
        />

        {/* Tasks Completed */}
        <StatCard
          label="Tasks Completed"
          value="312"
          trend="▲ 18% vs last month"
          trendTone="positive"
          Icon={CheckSquare}
          className="xl:col-span-1"
        />

        {/* Overdue Tasks */}
        <div className="rounded-2xl border border-white/5 bg-card/65 p-5.5 shadow-sm glass-card flex items-center justify-between hover:-translate-y-0.5 hover:border-white/10 transition-all duration-300">
          <div className="min-w-0">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">Overdue Tasks</span>
            <span className="font-display text-2xl font-bold tracking-tight text-foreground mt-1.5 block">23</span>
            <span className="text-[10px] font-medium text-rose-500 flex items-center gap-0.5 mt-1">
              ▼ 6% <span className="text-muted-foreground">vs last month</span>
            </span>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-500">
            <Clock className="h-4.5 w-4.5" />
          </span>
        </div>

        {/* Open Risks */}
        <div className="rounded-2xl border border-white/5 bg-card/65 p-5.5 shadow-sm glass-card flex items-center justify-between hover:-translate-y-0.5 hover:border-white/10 transition-all duration-300">
          <div className="min-w-0">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">Open Risks</span>
            <span className="font-display text-2xl font-bold tracking-tight text-foreground mt-1.5 block">12</span>
            <span className="text-[9px] font-bold text-muted-foreground block mt-1">
              <span className="text-rose-500">High: 3</span> · <span className="text-amber-500">Med: 6</span> · <span className="text-emerald-500">Low: 3</span>
            </span>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-500">
            <AlertOctagon className="h-4.5 w-4.5" />
          </span>
        </div>

        {/* AI Cost (Neutralized style) */}
        <div className="rounded-2xl border border-white/5 bg-card/65 p-5.5 shadow-sm glass-card flex items-center justify-between hover:-translate-y-0.5 hover:border-white/10 transition-all duration-300">
          <div className="min-w-0">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">AI Cost (MTD)</span>
            <span className="font-display text-2xl font-bold tracking-tight text-foreground mt-1.5 block">$8,450</span>
            <span className="text-[10px] font-medium text-emerald-500 flex items-center gap-0.5 mt-1">
              ▲ 12% <span className="text-muted-foreground">vs last month</span>
            </span>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-foreground/5 border border-foreground/10 text-muted-foreground">
            <DollarSign className="h-4.5 w-4.5" />
          </span>
        </div>
      </div>

      {/* Middle Row - Charts */}
      <div className="grid gap-5 md:grid-cols-6 lg:grid-cols-12">
        {/* Projects by Health Pie Chart */}
        <div className="md:col-span-3 lg:col-span-3">
          <ChartCard
            title="Projects by Health"
            total={healthData.total}
            totalLabel="Total Projects"
            items={healthData.items}
            onSegmentClick={(label) => handleSegmentClick("Project Health Overview", label)}
            rightSlot={
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-1 rounded-md border border-border bg-secondary px-2.5 py-1 text-xs cursor-pointer hover:bg-secondary/80 outline-none">
                    {healthFilter} <ChevronDown className="h-3 w-3 text-muted-foreground" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-40 bg-popover border border-border shadow-md rounded-lg p-1 text-xs z-50">
                  {["All Projects", "My Projects Only", "Urgent Projects"].map((option) => (
                    <DropdownMenuItem
                      key={option}
                      onClick={() => setHealthFilter(option)}
                      className={`cursor-pointer px-2.5 py-1.5 rounded transition hover:bg-secondary ${healthFilter === option ? "font-semibold text-primary" : "text-white"
                        }`}
                    >
                      {option}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            }
          />
        </div>

        {/* Project Progress Overview Line Chart */}
        <div className="md:col-span-6 lg:col-span-6 rounded-2xl border border-white/5 bg-card p-5 shadow-sm glass-card flex flex-col justify-between">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-sm text-foreground">Project Progress Overview</h3>
            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-info inline-block" />Alpha</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-success inline-block" />Beta</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-purple-500 inline-block" />Gamma</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-warning inline-block" />Delta</span>
            </div>
          </div>

          <div className="h-32 flex-1 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={progressData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <filter id="glowAlpha" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="oklch(0.68 0.14 220)" floodOpacity="0.4" />
                  </filter>
                  <filter id="glowBeta" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="oklch(0.72 0.16 142)" floodOpacity="0.4" />
                  </filter>
                  <filter id="glowGamma" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="oklch(0.62 0.20 300)" floodOpacity="0.4" />
                  </filter>
                  <filter id="glowDelta" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="oklch(0.82 0.15 75)" floodOpacity="0.4" />
                  </filter>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                <XAxis dataKey="date" stroke="var(--chart-text)" style={{ fontSize: 9, fontFamily: "var(--font-sans)", fontWeight: 600 }} />
                <YAxis domain={[0, 100]} tickFormatter={(val) => `${val}%`} stroke="var(--chart-text)" style={{ fontSize: 9, fontFamily: "var(--font-sans)", fontWeight: 600 }} />
                <Tooltip
                  contentStyle={{ background: "var(--chart-tooltip-bg)", border: "1px solid var(--chart-tooltip-border)", borderRadius: 10, fontSize: 10 }}
                  labelStyle={{ color: "var(--chart-text)", fontWeight: "bold" }}
                />
                <Line type="monotone" dataKey="Alpha" stroke="oklch(0.68 0.14 220)" strokeWidth={2.5} activeDot={{ r: 4 }} style={{ filter: "url(#glowAlpha)" }} />
                <Line type="monotone" dataKey="Beta" stroke="oklch(0.72 0.16 142)" strokeWidth={2.5} activeDot={{ r: 4 }} style={{ filter: "url(#glowBeta)" }} />
                <Line type="monotone" dataKey="Gamma" stroke="oklch(0.62 0.20 300)" strokeWidth={2.5} activeDot={{ r: 4 }} style={{ filter: "url(#glowGamma)" }} />
                <Line type="monotone" dataKey="Delta" stroke="oklch(0.82 0.15 75)" strokeWidth={2.5} activeDot={{ r: 4 }} style={{ filter: "url(#glowDelta)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tasks by Status Pie Chart */}
        <div className="md:col-span-3 lg:col-span-3">
          <ChartCard
            title="Tasks by Status"
            total={tasksData.total}
            totalLabel="Total Tasks"
            items={tasksData.items}
            onSegmentClick={(label) => handleSegmentClick("Tasks by Status", label)}
            rightSlot={
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-1 rounded-md border border-border bg-secondary px-2.5 py-1 text-xs cursor-pointer hover:bg-secondary/80 outline-none">
                    {taskFilter} <ChevronDown className="h-3 w-3 text-muted-foreground" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-40 bg-popover border border-border shadow-md rounded-lg p-1 text-xs z-50">
                  {["This Week", "This Month", "All Time"].map((option) => (
                    <DropdownMenuItem
                      key={option}
                      onClick={() => setTaskFilter(option)}
                      className={`cursor-pointer px-2.5 py-1.5 rounded transition hover:bg-secondary ${taskFilter === option ? "font-semibold text-primary" : "text-white"
                        }`}
                    >
                      {option}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            }
          />
        </div>
      </div>

      {/* AI Insights Intelligence Hub (Full-Width Premium Advisory) */}
      <div 
        className="mt-9 rounded-2xl border border-[#00f0ff]/30 p-6 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.7),_0_0_35px_rgba(0,240,255,0.06),_inset_0_1px_1.5px_rgba(255,255,255,0.08)] glass-card flex flex-col hover:-translate-y-0.5 transition-all duration-300"
        style={{
          background: "radial-gradient(circle at 50% 0%, rgba(0, 240, 255, 0.05) 0%, transparent 65%), rgba(3, 7, 18, 0.75)"
        }}
      >
        <div className="flex items-center justify-between mb-4.5">
          <div className="flex items-center">
            <div className="flex h-7.5 w-7.5 items-center justify-center rounded-lg bg-[#00f0ff]/10 border border-[#00f0ff]/25 text-[#00f0ff] shadow-[0_0_12px_rgba(0,240,255,0.25)] mr-2 shrink-0 animate-[pulse_2s_infinite]">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
            <h3 className="font-semibold text-sm text-foreground tracking-tight">LARA AI Intelligent Advisory</h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-medium text-muted-foreground/60">Last analyzed: 2m ago</span>
            <span className="rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30 px-2.5 py-0.75 text-[9px] font-bold tracking-wider text-[#00f0ff] uppercase flex items-center gap-1.5 shadow-[0_0_10px_rgba(0,240,255,0.15)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00f0ff] animate-ping" />
              Active telemetry
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4.5">
          {/* Card A (Highest priority budget warning card, visually emphasized) */}
          <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/[0.03] flex flex-col justify-between hover:border-amber-500/45 transition-all duration-300 hover:bg-amber-500/[0.05] shadow-[0_0_22px_rgba(245,158,11,0.05)]">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                  Budget Warning
                </span>
                <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.25 text-[9px] font-bold tracking-wider text-emerald-500">Confidence: 94%</span>
              </div>
              <h4 className="text-xs font-semibold text-foreground mb-1">Budget utilization is at 91% — approaching limit</h4>
              <p className="text-[10.5px] text-muted-foreground leading-relaxed">Project Alpha resources are projected to exceed allocated limits in 5 days due to intense database testing cycles.</p>
            </div>
            <div className="mt-3.5 flex items-center justify-between gap-2">
              <button className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-3 py-1.5 text-[10px] font-bold text-amber-500 hover:bg-amber-500/20 transition cursor-pointer">
                Review Budget
              </button>
            </div>
          </div>
          {/* Card B */}
          <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02] flex flex-col justify-between hover:border-[#00f0ff]/30 transition-all duration-300 hover:bg-white/[0.04] hover:shadow-[0_0_20px_rgba(0,240,255,0.04)]">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider">Resource Bottleneck</span>
                <span className="rounded-full bg-amber-500/10 border border-amber-500/20 px-2 py-0.25 text-[9px] font-bold tracking-wider text-amber-500">Confidence: 89%</span>
              </div>
              <h4 className="text-xs font-semibold text-foreground mb-1">Resource allocation efficiency dropped to 72%</h4>
              <p className="text-[10.5px] text-muted-foreground leading-relaxed">Project Beta is under-resourced. 2 critical path UI tasks are delayed due to missing front-end developers.</p>
            </div>
            <div className="mt-3.5 flex items-center justify-between gap-2">
              <button className="rounded-lg border border-border bg-card px-3 py-1.5 text-[10px] font-bold text-foreground hover:bg-secondary hover:text-foreground transition cursor-pointer">
                Reassign Team
              </button>
            </div>
          </div>
          {/* Card C */}
          <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02] flex flex-col justify-between hover:border-[#00f0ff]/30 transition-all duration-300 hover:bg-white/[0.04] hover:shadow-[0_0_20px_rgba(0,240,255,0.04)]">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-[#00f0ff] uppercase tracking-wider">Risk Telemetry</span>
                <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.25 text-[9px] font-bold tracking-wider text-emerald-500">Confidence: 92%</span>
              </div>
              <h4 className="text-xs font-semibold text-foreground mb-1">Model latency spike risk in Project Gamma</h4>
              <p className="text-[10.5px] text-muted-foreground leading-relaxed">Telemetry indicates fine-tuning response latency has spiked by 14% over the last 48 hours.</p>
            </div>
            <div className="mt-3.5 flex items-center justify-between gap-2">
              <button className="rounded-lg border border-border bg-card px-3 py-1.5 text-[10px] font-bold text-foreground hover:bg-secondary hover:text-foreground transition cursor-pointer">
                View Metrics
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Row 1 - Recent Projects (col-span-8), Top Risks (col-span-4) */}
      <div className="grid gap-5 grid-cols-1 lg:grid-cols-12 mt-9">
        {/* Recent Projects (spans 8 columns) */}
        <section className="lg:col-span-8 rounded-2xl border border-white/5 bg-card/65 p-6 shadow-sm glass-card flex flex-col hover:-translate-y-0.5 hover:border-white/10 transition-all duration-300">
          <div className="mb-4.5 flex items-center justify-between">
            <h3 className="font-semibold text-sm text-foreground">Recent Workspaces</h3>
            <Link to="/projects" className="text-[10px] font-bold text-primary hover:underline">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-muted-foreground font-bold">
                  <th className="pb-2.5 font-semibold">Workspace</th>
                  <th className="pb-2.5 font-semibold">Owner</th>
                  <th className="pb-2.5 font-semibold">Priority</th>
                  <th className="pb-2.5 font-semibold">Status</th>
                  <th className="pb-2.5 font-semibold">Progress</th>
                  <th className="pb-2.5 font-semibold">Last Updated</th>
                  <th className="pb-2.5 font-semibold">End Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {recentProjects.map((p, idx) => {
                  // Add priority logic dynamically
                  const priority = idx === 2 ? "High" : idx === 1 ? "Medium" : "Normal";
                  const priorityColor = priority === "High" ? "text-rose-500 bg-rose-500/10 border-rose-500/20" : priority === "Medium" ? "text-amber-500 bg-amber-500/10 border-amber-500/20" : "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
                  const lastUpdated = idx === 0 ? "10m ago" : idx === 1 ? "2h ago" : idx === 2 ? "1d ago" : idx === 3 ? "3d ago" : "4d ago";
                  
                  return (
                    <tr key={idx} className="hover:bg-black/5 dark:hover:bg-white/8 transition duration-150">
                      <td className="py-3 font-semibold text-foreground flex items-center gap-2">
                        <div className="h-6.5 w-6.5 rounded bg-[#00f0ff]/10 text-[#00f0ff] flex items-center justify-center text-[10px] font-bold shrink-0 border border-[#00f0ff]/20">
                          {p.name.charAt(0)}
                        </div>
                        <span className="truncate max-w-[130px]">{p.name}</span>
                      </td>
                      <td className="py-3 text-muted-foreground font-medium">
                        <div
                          onClick={() => setSelectedProfile(p.owner)}
                          className="flex items-center gap-1.5 cursor-pointer group w-fit"
                        >
                          {userProfiles[p.owner]?.avatarUrl ? (
                            <img
                              src={userProfiles[p.owner].avatarUrl}
                              alt={p.owner}
                              className="h-5 w-5 rounded-full object-cover shadow-sm border border-white/5 transition group-hover:ring-2 group-hover:ring-primary/40 shrink-0"
                            />
                          ) : (
                            <div className="h-5 w-5 rounded-full bg-white/10 flex items-center justify-center text-[9px] font-bold text-white shadow-sm border border-white/5 transition group-hover:bg-primary/20 group-hover:text-primary shrink-0">
                              {p.owner.split(" ").map(n => n[0]).join("")}
                            </div>
                          )}
                          <span className="truncate max-w-[80px] group-hover:text-foreground group-hover:underline">{p.owner}</span>
                        </div>
                      </td>
                      <td className="py-3">
                        <span className={`px-2 py-0.25 rounded-[4px] text-[9px] font-bold border shrink-0 ${priorityColor}`}>
                          {priority}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className="flex items-center gap-1.5">
                          <span className={`h-1.5 w-1.5 rounded-full ${p.status === "On Track" ? "bg-emerald-500" : p.status === "At Risk" ? "bg-amber-500" : "bg-rose-500"} inline-block`} />
                          <span className="font-semibold text-[10.5px]">{p.status}</span>
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-2 min-w-[70px]">
                          <div className="h-1.5 w-12 overflow-hidden rounded-full bg-white/5 border border-white/5 flex">
                            <div className={`h-full rounded-full ${p.color}`} style={{ width: `${p.progress}%` }} />
                          </div>
                          <span className="text-[10px] font-bold text-muted-foreground w-8">{p.progress}%</span>
                        </div>
                      </td>
                      <td className="py-3 text-muted-foreground font-semibold">
                        {lastUpdated}
                      </td>
                      <td className={`py-3 font-semibold ${p.dateAlert ? "text-rose-500 animate-pulse" : "text-muted-foreground"}`}>
                        {p.endDate}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Top Risks (spans 4 columns) */}
        <section className="lg:col-span-4 rounded-2xl border border-white/5 bg-card/65 p-6 shadow-sm glass-card flex flex-col justify-between hover:-translate-y-0.5 hover:border-white/10 transition-all duration-300">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-sm text-foreground">Top Risks</h3>
            <button className="text-[10px] font-bold text-primary hover:underline">View all risks →</button>
          </div>
          <ul className="space-y-3.5">
            {topRisks.map((risk, index) => (
              <li key={index} className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-black/[0.04] dark:border-white/10 bg-black/[0.02] dark:bg-white/8 hover:bg-black/[0.04] dark:hover:bg-white/10 transition">
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-foreground">{risk.title}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{risk.project}</div>
                </div>
                <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold border shrink-0 ${risk.color}`}>
                  {risk.level}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Row 2 - Recent Activity (col-span-8), Upcoming Events (col-span-4) */}
      <div className="grid gap-5 grid-cols-1 lg:grid-cols-12 mt-9">
        {/* Recent Activity (spans 8 columns, sliced to show 5 items) */}
        <section className="lg:col-span-8 rounded-2xl border border-white/5 bg-card/65 p-6 shadow-sm glass-card flex flex-col hover:-translate-y-0.5 hover:border-white/10 transition-all duration-300">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-sm text-foreground">Recent Activity</h3>
            <Link to="/projects" className="text-[10px] font-bold text-primary hover:underline">View all</Link>
          </div>
          <ul className="space-y-3.5">
            {recentActivities.slice(0, 5).map((act, index) => (
              <li key={index} className="flex items-start gap-2.5 p-2.5 rounded-xl border border-black/[0.08] dark:border-white/10 bg-black/5 dark:bg-white/8 hover:bg-black/10 dark:hover:bg-white/10 transition">
                {userProfiles[act.user]?.avatarUrl ? (
                  <img
                    onClick={() => setSelectedProfile(act.user)}
                    src={userProfiles[act.user].avatarUrl}
                    alt={act.user}
                    className="h-7 w-7 rounded-full object-cover shadow-sm border border-white/5 shrink-0 mt-0.5 cursor-pointer hover:ring-2 hover:ring-primary/40 transition"
                  />
                ) : (
                  <div
                    onClick={() => setSelectedProfile(act.user)}
                    className="h-7 w-7 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center text-[9px] font-bold text-white shadow-sm border border-white/5 shrink-0 mt-0.5 cursor-pointer hover:from-primary/50 hover:to-primary/30 transition"
                  >
                    {act.initials}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-1.5">
                    <span
                      onClick={() => setSelectedProfile(act.user)}
                      className="text-[11px] font-semibold text-foreground truncate cursor-pointer hover:text-primary hover:underline"
                    >
                      {act.user}
                    </span>
                    <span className="text-[9px] text-muted-foreground shrink-0">{act.time}</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground leading-tight mt-0.5">
                    {act.action}
                  </div>
                  <div className="text-[9px] text-primary/80 font-medium truncate mt-0.5 font-semibold">
                    {act.subtext}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Upcoming Events (spans 4 columns, showing 5 events) */}
        <section className="lg:col-span-4 rounded-2xl border border-white/5 bg-card/65 p-6 shadow-sm glass-card flex flex-col justify-between hover:-translate-y-0.5 hover:border-white/10 transition-all duration-300">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-sm text-foreground">Upcoming Events</h3>
            <button className="text-[10px] font-bold text-primary hover:underline">View calendar</button>
          </div>
          <ul className="space-y-3.5">
            {upcomingEvents.map((event, index) => (
              <li key={index} className="flex items-center gap-3 p-2.5 rounded-xl border border-black/[0.04] dark:border-white/10 bg-black/[0.02] dark:bg-white/8 hover:bg-black/[0.04] dark:hover:bg-white/10 transition">
                <div className="flex flex-col items-center justify-center h-12 w-12 shrink-0 rounded-lg bg-black/[0.04] dark:bg-white/10 border border-black/[0.04] dark:border-white/15 text-center leading-none">
                  <span className="text-[8px] font-bold text-muted-foreground tracking-wider">{event.month}</span>
                  <span className="text-base font-bold text-foreground mt-1">{event.day}</span>
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-foreground">{event.title}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{event.project}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5 flex items-center gap-1">
                    <Clock className="h-3 w-3 inline" />
                    {event.time}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Footer Update Timestamp */}
      <div className="text-center text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60 border-t border-white/5 pt-6 pb-2 flex items-center justify-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
        Last updated: May 20, 2025 10:30 AM
      </div>

      {/* Segment Click Detail Modal */}
      {selectedDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSelectedDetails(null)}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-300"
          />
          <div className="relative w-full max-w-md bg-card border border-white/10 shadow-2xl rounded-2xl p-6 z-10 animate-fade-in text-xs backdrop-blur-xl">
            <button
              onClick={() => setSelectedDetails(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/5 border border-white/10 text-muted-foreground hover:text-white cursor-pointer transition"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="mb-4">
              <span
                className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.75 rounded text-black font-sans"
                style={{ background: selectedDetails.color }}
              >
                {selectedDetails.subtitle}
              </span>
              <h3 className="font-display text-lg font-bold text-foreground mt-2.5">
                {selectedDetails.title}
              </h3>
            </div>

            <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
              {selectedDetails.items.map((item, idx) => (
                <div key={idx} className="p-3 border border-white/5 rounded-xl bg-white/1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-xs text-foreground">{item.name}</span>
                    {item.extra && (
                      <span className="text-[10px] text-primary font-bold bg-primary/10 border border-primary/15 px-2 py-0.5 rounded">
                        {item.extra}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-1.5 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedDetails(null)}
                className="bg-primary text-black font-bold px-4 py-2 rounded-lg hover:opacity-95 active:scale-95 transition cursor-pointer"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* User Profile Modal */}
      {selectedProfile && userProfiles[selectedProfile] && (() => {
        const u = userProfiles[selectedProfile];
        const initials = u.name.split(" ").map(n => n[0]).join("");
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              onClick={() => setSelectedProfile(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-300"
            />
            <div className="relative w-full max-w-sm bg-card border border-white/10 shadow-2xl rounded-2xl p-6 z-10 animate-fade-in backdrop-blur-xl flex flex-col items-center">
              <button
                onClick={() => setSelectedProfile(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/5 border border-white/10 text-muted-foreground hover:text-white cursor-pointer transition"
              >
                <X className="h-4 w-4" />
              </button>

              {/* User Avatar header */}
              {u.avatarUrl ? (
                <img
                  src={u.avatarUrl}
                  alt={u.name}
                  className="h-16 w-16 rounded-full object-cover shadow-md border-2 border-white/10 mb-4"
                />
              ) : (
                <div className={`h-16 w-16 rounded-full bg-gradient-to-br ${u.avatarColor} flex items-center justify-center text-xl font-bold text-white shadow-md border-2 border-white/10 mb-4`}>
                  {initials}
                </div>
              )}

              <h3 className="font-display text-lg font-bold text-foreground text-center">
                {u.name}
              </h3>
              <p className="text-xs font-semibold text-primary text-center mt-0.5">
                {u.role}
              </p>
              <p className="text-[10px] text-muted-foreground text-center mt-0.5 uppercase tracking-wider font-semibold">
                {u.department}
              </p>

              {/* Contact card */}
              <div className="w-full mt-4 p-3 rounded-xl border border-white/5 bg-white/1.5 text-center text-xs text-muted-foreground">
                <span className="font-medium text-foreground block">{u.email}</span>
                <span className="text-[9px] mt-1 block">Slack status: Active</span>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-2 w-full mt-4">
                <div className="p-2.5 rounded-xl border border-white/5 bg-white/1 text-center">
                  <div className="text-sm font-bold text-foreground">{u.projectsCount}</div>
                  <div className="text-[8px] font-bold uppercase tracking-wider text-muted-foreground mt-0.5">Projects</div>
                </div>
                <div className="p-2.5 rounded-xl border border-white/5 bg-white/1 text-center">
                  <div className="text-sm font-bold text-foreground">{u.tasksCompleted}</div>
                  <div className="text-[8px] font-bold uppercase tracking-wider text-muted-foreground mt-0.5">Completed</div>
                </div>
                <div className="p-2.5 rounded-xl border border-white/5 bg-white/1 text-center">
                  <div className="text-sm font-bold text-foreground">{u.overdueTasks}</div>
                  <div className="text-[8px] font-bold uppercase tracking-wider text-muted-foreground mt-0.5">Overdue</div>
                </div>
              </div>

              {/* Active projects list */}
              <div className="w-full mt-4 text-left">
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5 pl-1">Active Projects</h4>
                <div className="flex flex-wrap gap-1.5">
                  {u.activeProjects.map((pName) => (
                    <span key={pName} className="px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[9px] font-bold text-primary">
                      {pName}
                    </span>
                  ))}
                </div>
              </div>

              {/* Skills / Expertise list */}
              <div className="w-full mt-4 text-left">
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5 pl-1">Key Expertise</h4>
                <div className="flex flex-wrap gap-1">
                  {u.skills.map((skill) => (
                    <span key={skill} className="px-2 py-0.5 rounded bg-white/4 border border-white/5 text-[9px] font-semibold text-muted-foreground">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 w-full">
                <button
                  onClick={() => setSelectedProfile(null)}
                  className="w-full bg-secondary border border-border text-foreground font-bold py-2 rounded-lg hover:bg-secondary/80 active:scale-98 transition cursor-pointer text-xs"
                >
                  Close Profile
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </WorkspacePage>
  );
}

function ChartCard({
  title,
  total,
  totalLabel,
  items,
  rightSlot,
  onSegmentClick,
}: {
  title: string;
  total: string;
  totalLabel: string;
  items: { label: string; pct: number; count: number; color: string }[];
  rightSlot?: React.ReactNode;
  onSegmentClick?: (label: string) => void;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const radius = 50;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;

  let accumulatedPercent = 0;

  return (
    <section className="rounded-2xl border border-white/5 bg-card p-5 shadow-sm glass-card flex flex-col justify-between h-full">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold text-sm text-foreground">{title}</h3>
        {rightSlot}
      </div>
      <div className="flex items-center gap-4 flex-1 mt-2 min-h-[112px]">
        {isMounted ? (
          <>
            <div className="relative h-28 w-28 shrink-0">
              <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                {/* Background track ring */}
                <circle
                  cx="60"
                  cy="60"
                  r={radius}
                  fill="transparent"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth={strokeWidth}
                />
                {items.map((item, index) => {
                  if (item.pct === 0) return null;
                  const strokeLength = Math.max(0, (item.pct / 100) * circumference - 2);
                  const strokeOffset = -(accumulatedPercent / 100) * circumference;
                  accumulatedPercent += item.pct;

                  const isHovered = hoveredIndex === index;

                  return (
                    <circle
                      key={item.label}
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="transparent"
                      stroke={item.color}
                      strokeWidth={isHovered ? strokeWidth + 2 : strokeWidth}
                      strokeDasharray={`${strokeLength} ${circumference}`}
                      strokeDashoffset={strokeOffset}
                      className="transition-all duration-300 cursor-pointer origin-center hover:opacity-90"
                      style={{
                        filter: isHovered ? `drop-shadow(0 0 5px ${item.color})` : "none",
                      }}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onClick={() => onSegmentClick?.(item.label)}
                    >
                      <title>{`${item.label}: ${item.count} (${item.pct}%)`}</title>
                    </circle>
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-2 text-center">
                {hoveredIndex !== null ? (
                  <>
                    <div className="text-[9px] font-bold uppercase tracking-wider line-clamp-1 max-w-[80px] text-muted-foreground">
                      {items[hoveredIndex].label}
                    </div>
                    <div className="font-display text-base font-bold leading-tight mt-0.5 text-foreground">
                      {items[hoveredIndex].count}
                    </div>
                    <div className="text-[8px] text-primary font-bold leading-none mt-0.5">
                      {items[hoveredIndex].pct}%
                    </div>
                  </>
                ) : (
                  <>
                    <div className="font-display text-xl font-bold leading-tight text-foreground">
                      {total}
                    </div>
                    <div className="text-[8px] font-bold uppercase tracking-wider text-muted-foreground mt-0.5">
                      {totalLabel}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Visual vertical divider */}
            <div className="h-20 w-px bg-border shrink-0 opacity-40 self-center" />

            <ul className="flex-1 space-y-0.5 text-[11px]">
              {items.map((it, idx) => (
                <li
                  key={it.label}
                  className="flex items-center justify-between gap-2.5 cursor-pointer py-1.5 transition duration-150 border-b border-border/20 last:border-b-0 hover:bg-secondary/40 px-1 rounded"
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => onSegmentClick?.(it.label)}
                >
                  <span className="flex items-center gap-1.5 min-w-0">
                    <span
                      className="h-2.5 w-2.5 rounded-full transition-all shrink-0"
                      style={{
                        background: it.color,
                        boxShadow: hoveredIndex === idx ? `0 0 6px ${it.color}` : "none",
                      }}
                    />
                    <span className={`truncate ${hoveredIndex === idx ? "font-bold text-foreground" : "text-muted-foreground"}`}>
                      {it.label}
                    </span>
                  </span>
                  <span className="text-[10px] font-bold text-foreground shrink-0 pl-1">
                    {it.count} <span className="text-[9px] font-normal text-muted-foreground">({it.pct}%)</span>
                  </span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center py-8">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        )}
      </div>
    </section>
  );
}


