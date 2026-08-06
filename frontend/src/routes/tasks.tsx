import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Avatar, Pill, StatCard, WorkspacePage } from "@/components/workspace-page";
import {
  AlarmClock,
  CircleDot,
  ClipboardList,
  MessageSquare,
  Paperclip,
  Plus,
  SlidersHorizontal,
  Trophy,
  CheckCircle2,
  Calendar,
  Search,
  ChevronDown,
  List,
  Kanban,
  MoreHorizontal,
  Sliders,
  Filter,
  CheckCircle,
  HelpCircle,
  Bell,
  Clock,
  GitBranch,
  GitCommit,
  X,
} from "lucide-react";

export const Route = createFileRoute("/tasks")({
  component: TasksPage,
  head: () => ({
    meta: [
      { title: "My Tasks — Lara" },
      { name: "description", content: "View and manage tasks assigned to you." },
    ],
  }),
});

type Task = {
  id: string;
  title: string;
  project: string;
  status: "To Do" | "In Progress" | "In Review" | "Completed" | "Overdue";
  priority: "High" | "Medium" | "Low";
  due: string;
  assignee: string;
  tags: string[];
  prevStatus?: "To Do" | "In Progress" | "In Review" | "Overdue";
};

const initialTasks: Task[] = [
  {
    id: "TAS-2456",
    title: "Review PRD for AI Recommendation Engine",
    project: "AI Platform Modernization",
    status: "In Progress",
    priority: "High",
    due: "May 22, 2025",
    assignee: "Salil (Director)",
    tags: ["PRD", "Review"],
  },
  {
    id: "TAS-2455",
    title: "Design database schema for analytics module",
    project: "BI & Reporting Upgrade",
    status: "To Do",
    priority: "Medium",
    due: "May 23, 2025",
    assignee: "Lloyd (Senior Manager)",
    tags: ["Design", "DB"],
  },
  {
    id: "TAS-2454",
    title: "Setup API gateway for microservices",
    project: "Cloud Migration Program",
    status: "In Progress",
    priority: "High",
    due: "May 24, 2025",
    assignee: "Ram (Manager)",
    tags: ["Backend", "DevOps"],
  },
  {
    id: "TAS-2453",
    title: "Prepare sprint demo for stakeholders",
    project: "Mobile App Redesign",
    status: "In Review",
    priority: "Medium",
    due: "May 26, 2025",
    assignee: "Nishant (Senior Dev)",
    tags: ["Demo", "Stakeholder"],
  },
  {
    id: "TAS-2452",
    title: "Analyze security findings and fix issues",
    project: "Cybersecurity Enhancement",
    status: "To Do",
    priority: "High",
    due: "May 27, 2025",
    assignee: "Salil (Director)",
    tags: ["Security", "Bug"],
  },
  {
    id: "TAS-2451",
    title: "Create test cases for login functionality",
    project: "Mobile App Redesign",
    status: "In Progress",
    priority: "Low",
    due: "May 28, 2025",
    assignee: "Lloyd (Senior Manager)",
    tags: ["Testing", "QA"],
  },
  {
    id: "TAS-2450",
    title: "Update documentation for deployment flow",
    project: "ERP Implementation",
    status: "To Do",
    priority: "Medium",
    due: "May 29, 2025",
    assignee: "Ram (Manager)",
    tags: ["Docs", "DevOps"],
  },
  {
    id: "TAS-2449",
    title: "Validate data migration scripts",
    project: "Cloud Migration Program",
    status: "Overdue",
    priority: "High",
    due: "May 20, 2025",
    assignee: "Nishant (Senior Dev)",
    tags: ["Migration", "DB"],
  },
];

const projectRepos: Record<string, string> = {
  "AI Platform Modernization": "lara-group/ai-platform",
  "BI & Reporting Upgrade": "lara-group/bi-reporting",
  "Cloud Migration Program": "lara-group/cloud-migration",
  "Mobile App Redesign": "lara-group/mobile-app",
  "Cybersecurity Enhancement": "lara-group/cybersecurity-core",
  "ERP Implementation": "lara-group/erp-core",
};

function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [searchVal, setSearchVal] = useState("");
  const [activeTab, setActiveTab] = useState<"All" | "Week" | "Overdue">("All");

  // GitHub webhook simulation states
  const [githubModalOpen, setGithubModalOpen] = useState(false);
  const [customRepo, setCustomRepo] = useState("lara-group/core-platform");
  const [lastDetectedId, setLastDetectedId] = useState("");
  const [commitMessage, setCommitMessage] = useState("[TAS-2456] Finalize PRD review & launch recommendation engine");
  const [toasts, setToasts] = useState<{ id: string; message: string }[]>([]);

  // Auto-detect and pre-fill customRepo based on matched task ID in commit message
  useMemo(() => {
    const match = commitMessage.match(/TAS-\d+/i);
    const detectedId = match ? match[0].toUpperCase() : "";
    if (detectedId && detectedId !== lastDetectedId) {
      setLastDetectedId(detectedId);
      const task = tasks.find((t) => t.id === detectedId);
      if (task) {
        setCustomRepo(projectRepos[task.project] || "lara-group/core-platform");
      }
    }
  }, [commitMessage, tasks, lastDetectedId]);

  const showToast = (message: string) => {
    const id = Math.random().toString();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const handleSimulateCommit = () => {
    const match = commitMessage.match(/TAS-\d+/i);
    if (match) {
      const taskId = match[0].toUpperCase();
      const task = tasks.find((t) => t.id === taskId);
      if (task) {
        setTasks((prev) =>
          prev.map((t) => {
            if (t.id === taskId) {
              return {
                ...t,
                status: "Completed",
                prevStatus: t.status !== "Completed" ? t.status : t.prevStatus,
              };
            }
            return t;
          })
        );
        showToast(`Task ${taskId} completed via GitHub push to ${customRepo}!`);
        setGithubModalOpen(false);
      } else {
        showToast(`Task ${taskId} not found in your board.`);
      }
    } else {
      showToast("No task ID found in commit message. Use format: [TAS-XXXX] message");
    }
  };
  
  // Filter states
  const [selectedStatus, setSelectedStatus] = useState<string>("All Status");
  const [selectedProject, setSelectedProject] = useState<string>("All Projects");
  const [selectedPriority, setSelectedPriority] = useState<string>("All Priorities");

  // Checkbox toggle logic: marks task as Completed and crosses it out
  const handleToggleComplete = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          if (t.status === "Completed") {
            return {
              ...t,
              status: t.prevStatus || "To Do",
              prevStatus: undefined,
            };
          } else {
            return {
              ...t,
              prevStatus: t.status,
              status: "Completed",
            };
          }
        }
        return t;
      })
    );
  };

  // Add Task inline helper
  const handleAddNewTask = () => {
    const nextId = `TAS-${2456 + tasks.length + 1}`;
    const newTask: Task = {
      id: nextId,
      title: "New AI Platform task draft",
      project: "AI Platform Modernization",
      status: "To Do",
      priority: "Medium",
      due: "May 30, 2025",
      assignee: "Nishant (Senior Dev)",
      tags: ["Draft"],
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  // Stats computation
  const stats = useMemo(() => {
    const total = tasks.length;
    const todo = tasks.filter((t) => t.status === "To Do").length;
    const progress = tasks.filter((t) => t.status === "In Progress").length;
    const review = tasks.filter((t) => t.status === "In Review").length;
    const completed = tasks.filter((t) => t.status === "Completed").length;
    const overdue = tasks.filter((t) => t.status === "Overdue").length;

    return {
      total,
      todo,
      progress,
      review,
      completed,
      overdue,
      todoPercent: total > 0 ? Math.round((todo / total) * 100) : 0,
      progressPercent: total > 0 ? Math.round((progress / total) * 100) : 0,
      reviewPercent: total > 0 ? Math.round((review / total) * 100) : 0,
      completedPercent: total > 0 ? Math.round((completed / total) * 100) : 0,
      overduePercent: total > 0 ? Math.round((overdue / total) * 100) : 0,
    };
  }, [tasks]);

  // Tab Filtering counts
  const weekTasksCount = tasks.filter((t) => t.status !== "Completed" && t.status !== "Overdue").length;
  const overdueTasksCount = tasks.filter((t) => t.status === "Overdue").length;

  // Filtered tasks computation
  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      // Tab filter
      if (activeTab === "Week" && (t.status === "Completed" || t.status === "Overdue")) return false;
      if (activeTab === "Overdue" && t.status !== "Overdue") return false;

      // Dropdown filters
      if (selectedStatus !== "All Status" && t.status !== selectedStatus) return false;
      if (selectedProject !== "All Projects" && t.project !== selectedProject) return false;
      if (selectedPriority !== "All Priorities" && t.priority !== selectedPriority) return false;

      // Search query
      if (searchVal.trim() !== "") {
        const query = searchVal.toLowerCase();
        const matchesTitle = t.title.toLowerCase().includes(query);
        const matchesProject = t.project.toLowerCase().includes(query);
        const matchesId = t.id.toLowerCase().includes(query);
        const matchesAssignee = t.assignee.toLowerCase().includes(query);
        return matchesTitle || matchesProject || matchesId || matchesAssignee;
      }

      return true;
    });
  }, [tasks, activeTab, selectedStatus, selectedProject, selectedPriority, searchVal]);

  return (
    <WorkspacePage
      activeLabel="My Tasks"
      title="My Tasks"
      subtitle="View and manage tasks assigned to you."
      actions={
        <div className="flex items-center gap-3">
          {/* Global search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 h-3.75 w-3.75 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search tasks, projects, or keywords..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="h-9 w-64 rounded-lg border border-border bg-card/60 pl-9 pr-8 text-xs text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition"
            />
            <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-border bg-muted px-1.5 py-0.25 text-[9px] font-medium text-muted-foreground">
              ⌘K
            </kbd>
          </div>

          <button className="flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-secondary transition cursor-pointer">
            <Bell className="h-3.75 w-3.75 text-muted-foreground animate-pulse" />
            <span className="relative flex h-2 w-2 -ml-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
          </button>
          <button
            onClick={() => setGithubModalOpen(true)}
            className="flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 text-xs font-semibold text-foreground hover:bg-secondary transition cursor-pointer shadow-sm"
          >
            <GitBranch className="h-4 w-4 text-emerald-500" />
            GitHub Sync
          </button>
          
          <button
            onClick={handleAddNewTask}
            className="flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-semibold text-black hover:bg-primary/95 transition shadow-lg cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            New Task
          </button>
        </div>
      }
    >
      {/* HIGH-FIDELITY COUNT CARDS */}
      <section className="mt-6 grid gap-4 grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
        <StatCard label="Total Tasks" value={stats.total} trend="All assigned tasks" Icon={ClipboardList} />
        <StatCard label="To Do" value={stats.todo} trend={`${stats.todoPercent}% of total`} Icon={CircleDot} />
        <StatCard label="In Progress" value={stats.progress} trend={`${stats.progressPercent}% of total`} Icon={Clock} />
        <StatCard label="In Review" value={stats.review} trend={`${stats.reviewPercent}% of total`} Icon={SlidersHorizontal} />
        <StatCard label="Completed" value={stats.completed} trend={`${stats.completedPercent}% of total`} Icon={Trophy} />
        <StatCard label="Overdue" value={stats.overdue} trend={`${stats.overduePercent}% of total`} Icon={AlarmClock} />
      </section>

      {/* FILTER BAR */}
      <div className="mt-6 flex flex-col gap-4 rounded-xl border border-white/5 bg-card/45 p-4 shadow-sm light:border-black/[0.08] light:bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {/* Status Dropdown */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="h-8 rounded-lg border border-border bg-card px-2.5 text-[11px] font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer hover:bg-secondary transition"
            >
              <option>All Status</option>
              <option>To Do</option>
              <option>In Progress</option>
              <option>In Review</option>
              <option>Completed</option>
              <option>Overdue</option>
            </select>

            {/* Projects Dropdown */}
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="h-8 rounded-lg border border-border bg-card px-2.5 text-[11px] font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer hover:bg-secondary transition"
            >
              <option>All Projects</option>
              <option>AI Platform Modernization</option>
              <option>BI & Reporting Upgrade</option>
              <option>Cloud Migration Program</option>
              <option>Mobile App Redesign</option>
              <option>Cybersecurity Enhancement</option>
              <option>ERP Implementation</option>
            </select>

            {/* Priorities Dropdown */}
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="h-8 rounded-lg border border-border bg-card px-2.5 text-[11px] font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer hover:bg-secondary transition"
            >
              <option>All Priorities</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            <button className="flex h-8 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-[11px] font-bold text-foreground hover:bg-secondary transition cursor-pointer">
              <Filter className="h-3.5 w-3.5 text-muted-foreground" />
              Filters
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] font-semibold text-muted-foreground flex items-center gap-1.5">
              Group by:
              <select className="h-8 rounded-lg border border-border bg-card px-2 text-[11px] font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer">
                <option>None</option>
                <option>Project</option>
                <option>Priority</option>
                <option>Due Date</option>
              </select>
            </span>

            {/* View Switcher toggle */}
            <div className="flex items-center rounded-lg border border-border bg-card p-0.5 shadow-sm">
              <button className="rounded p-1 text-primary bg-primary/10 transition cursor-pointer">
                <List className="h-3.5 w-3.5" />
              </button>
              <button className="rounded p-1 text-muted-foreground hover:text-foreground transition cursor-pointer">
                <Kanban className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* TABS NAVIGATION */}
        <div className="flex items-center border-b border-border/60">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab("All")}
              className={`pb-2 text-xs font-bold transition-all relative cursor-pointer ${
                activeTab === "All" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              All Tasks
              {activeTab === "All" && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />
              )}
            </button>

            <button
              onClick={() => setActiveTab("Week")}
              className={`pb-2 text-xs font-bold transition-all relative cursor-pointer flex items-center gap-1.5 ${
                activeTab === "Week" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Due This Week
              <span className="rounded bg-primary/10 px-1.5 py-0.25 text-[10px] font-extrabold text-primary">
                {weekTasksCount}
              </span>
              {activeTab === "Week" && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />
              )}
            </button>

            <button
              onClick={() => setActiveTab("Overdue")}
              className={`pb-2 text-xs font-bold transition-all relative cursor-pointer flex items-center gap-1.5 ${
                activeTab === "Overdue" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Overdue
              <span className="rounded bg-rose-500/10 px-1.5 py-0.25 text-[10px] font-extrabold text-rose-500">
                {overdueTasksCount}
              </span>
              {activeTab === "Overdue" && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />
              )}
            </button>
          </div>
        </div>

        {/* TASKS LIST TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border/60 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                <th className="pb-3 pl-2 w-10">
                  <input type="checkbox" className="rounded border-border accent-primary cursor-pointer h-3.5 w-3.5" />
                </th>
                <th className="pb-3 font-bold">Task</th>
                <th className="pb-3 font-bold">Project</th>
                <th className="pb-3 font-bold">Status</th>
                <th className="pb-3 font-bold">Priority</th>
                <th className="pb-3 font-bold">Due Date</th>
                <th className="pb-3 font-bold">Assignee</th>
                <th className="pb-3 font-bold">Tags</th>
                <th className="pb-3 font-bold text-right pr-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-muted-foreground">
                    No tasks found matching current filters.
                  </td>
                </tr>
              ) : (
                filteredTasks.map((t) => {
                  const isCompleted = t.status === "Completed";
                  return (
                    <tr
                      key={t.id}
                      className={`hover:bg-white/[0.015] light:hover:bg-black/[0.01] transition-colors ${
                        isCompleted ? "opacity-60 bg-emerald-500/[0.01]" : ""
                      }`}
                    >
                      {/* Checkbox */}
                      <td className="py-3.5 pl-2">
                        <input
                          type="checkbox"
                          checked={isCompleted}
                          onChange={() => handleToggleComplete(t.id)}
                          className="rounded border-border accent-primary cursor-pointer h-4 w-4"
                        />
                      </td>

                      {/* Task title and ID */}
                      <td className="py-3.5 pr-4">
                        <div className="flex flex-col">
                          <span
                            onClick={() => handleToggleComplete(t.id)}
                            className={`font-semibold text-foreground cursor-pointer hover:text-primary transition-all duration-300 ${
                              isCompleted ? "line-through text-muted-foreground font-normal" : ""
                            }`}
                          >
                            {t.title}
                          </span>
                          <span className="text-[10px] text-muted-foreground mt-0.5">{t.id}</span>
                        </div>
                      </td>

                      {/* Project */}
                      <td className="py-3.5 text-muted-foreground font-medium pr-4">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                            {t.project}
                          </div>
                          <span className="text-[10px] text-muted-foreground/80 font-mono mt-0.75 flex items-center gap-1">
                            <GitBranch className="h-2.5 w-2.5 text-emerald-500" />
                            {projectRepos[t.project] || "lara-group/core-platform"}
                          </span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 pr-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-0.75 text-[10px] font-bold border uppercase tracking-wider ${
                            t.status === "Completed"
                              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                              : t.status === "In Progress"
                              ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                              : t.status === "In Review"
                              ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                              : t.status === "Overdue"
                              ? "bg-rose-500/10 text-rose-500 border-rose-500/20"
                              : "bg-white/5 text-foreground border-white/5"
                          }`}
                        >
                          {t.status === "Completed" && <CheckCircle className="h-3 w-3" />}
                          {t.status}
                        </span>
                      </td>

                      {/* Priority */}
                      <td className="py-3.5 pr-4">
                        <span
                          className={`inline-flex items-center gap-1 text-[10.5px] font-bold ${
                            t.priority === "High"
                              ? "text-rose-500"
                              : t.priority === "Medium"
                              ? "text-amber-500"
                              : "text-emerald-500"
                          }`}
                        >
                          {t.priority === "High" ? "▲" : t.priority === "Medium" ? "▬" : "▼"} {t.priority}
                        </span>
                      </td>

                      {/* Due Date */}
                      <td className="py-3.5 pr-4">
                        <span
                          className={`font-semibold ${
                            t.status === "Overdue" ? "text-rose-500 animate-pulse" : "text-muted-foreground"
                          }`}
                        >
                          {t.due}
                        </span>
                      </td>

                      {/* Assignee */}
                      <td className="py-3.5 pr-4">
                        <div className="flex items-center gap-2">
                          <Avatar name={t.assignee} size="sm" />
                          <span className="font-semibold text-foreground truncate max-w-[120px]">
                            {t.assignee.split(" ")[0]}
                          </span>
                        </div>
                      </td>

                      {/* Tags */}
                      <td className="py-3.5 pr-4">
                        <div className="flex flex-wrap gap-1">
                          {t.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded bg-secondary border border-border px-1.5 py-0.25 text-[9.5px] font-bold text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 text-right pr-2">
                        <button className="p-1 rounded hover:bg-secondary text-muted-foreground hover:text-foreground transition cursor-pointer">
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION FOOTER */}
        <div className="flex items-center justify-between border-t border-border/40 pt-3 text-[11px] text-muted-foreground">
          <span>Showing 1 to {filteredTasks.length} of {filteredTasks.length} tasks</span>
          <div className="flex items-center gap-1.5">
            <button className="h-7 w-7 rounded border border-border bg-card flex items-center justify-center font-bold text-foreground cursor-pointer hover:bg-secondary transition disabled:opacity-50" disabled>
              &lt;
            </button>
            <button className="h-7 px-2.5 rounded border border-primary bg-primary/10 flex items-center justify-center font-extrabold text-primary cursor-pointer">
              1
            </button>
            <button className="h-7 w-7 rounded border border-border bg-card flex items-center justify-center font-bold text-foreground cursor-pointer hover:bg-secondary transition disabled:opacity-50" disabled>
              &gt;
            </button>
          </div>
        </div>
      </div>

      {/* GITHUB WEBHOOK SIMULATOR MODAL */}
      {githubModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-card p-6 shadow-2xl">
            <button
              onClick={() => setGithubModalOpen(false)}
              className="absolute right-4 top-4 rounded-lg p-1 text-muted-foreground hover:bg-secondary hover:text-foreground transition cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <GitBranch className="h-5 w-5 text-emerald-500" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">GitHub Integration</h3>
                <p className="text-[11px] text-muted-foreground">Simulate pushing a commit to resolve tasks via comments</p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Target Repository</label>
                <div className="relative">
                  <GitBranch className="absolute left-3 top-1/2 -translate-y-1/2 h-3.75 w-3.75 text-emerald-500 pointer-events-none" />
                  <input
                    type="text"
                    value={customRepo}
                    onChange={(e) => setCustomRepo(e.target.value)}
                    className="h-9 w-full rounded-lg border border-border bg-secondary/50 pl-9 pr-3 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary transition font-mono"
                    placeholder="owner/repo"
                  />
                </div>
                {(() => {
                  const detectedTaskId = commitMessage.match(/TAS-\d+/i)?.[0]?.toUpperCase();
                  const detectedTask = detectedTaskId ? tasks.find((t) => t.id === detectedTaskId) : null;
                  if (detectedTask) {
                    return (
                      <span className="text-[9.5px] text-emerald-400 block mt-1 font-medium select-none">
                        ✓ Automatically detected repo from project: <span className="underline">{detectedTask.project}</span>
                      </span>
                    );
                  }
                  return null;
                })()}
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Simulated Commit Message</label>
                <textarea
                  value={commitMessage}
                  onChange={(e) => setCommitMessage(e.target.value)}
                  className="w-full min-h-[72px] rounded-lg border border-border bg-secondary/50 p-3 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary transition resize-none"
                  placeholder="e.g. [TAS-2456] Fix recommendation engine bug"
                />
                <span className="text-[9px] text-muted-foreground block mt-1">
                  💡 Include a task ID (e.g. <code className="text-primary font-bold">TAS-2456</code>) in the message to automatically check off the task.
                </span>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  onClick={() => setGithubModalOpen(false)}
                  className="rounded-lg border border-border bg-card px-4 py-2 text-xs font-bold text-foreground hover:bg-secondary transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSimulateCommit}
                  className="flex items-center gap-1.5 rounded-lg bg-emerald-500 text-black px-4 py-2 text-xs font-bold hover:bg-emerald-400 transition cursor-pointer shadow-lg"
                >
                  <GitCommit className="h-3.75 w-3.75" />
                  Simulate Git Push
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATIONS STACK */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-950/90 backdrop-blur-md px-4 py-3 text-xs font-semibold text-emerald-300 shadow-2xl"
          >
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 border border-emerald-500/30">
              <CheckCircle className="h-3.75 w-3.75 text-emerald-400" />
            </div>
            <div className="flex-1">{toast.message}</div>
          </div>
        ))}
      </div>
    </WorkspacePage>
  );
}
