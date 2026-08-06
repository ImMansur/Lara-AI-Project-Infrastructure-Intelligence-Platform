import { createFileRoute, Link } from "@tanstack/react-router";
import { Avatar, Pill, ProgressBar, StatCard, WorkspacePage } from "@/components/workspace-page";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { projects } from "@/lib/projects-data";
import { projectAiSpend } from "@/lib/cost-rollup";
import {
  AlertTriangle,
  Download,
  FolderKanban,
  ListFilter,
  MoreHorizontal,
  Plus,
  Search,
  Target,
  Wallet,
  Cpu,
} from "lucide-react";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
  head: () => ({
    meta: [
      { title: "Projects — Lara" },
      { name: "description", content: "Track portfolio health, delivery, and project milestones." },
    ],
  }),
});

const filters = [
  { label: "All", count: 18, active: true },
  { label: "On Track", count: 7 },
  { label: "At Risk", count: 6 },
  { label: "Off Track", count: 3 },
  { label: "On Hold", count: 1 },
  { label: "Not Started", count: 1 },
];

function ProjectsPage() {
  return (
    <WorkspacePage
      activeLabel="Projects"
      title="Projects"
      subtitle="Portfolio visibility across all active initiatives and client programs."
      actions={
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium text-muted-foreground transition hover:text-foreground">
            <Download className="h-3.5 w-3.5" /> Export
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90">
            <Plus className="h-3.5 w-3.5" /> New Project
          </button>
        </div>
      }
    >
      <section className="mt-6 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Active Projects" value="18" trend="+3 this month" Icon={FolderKanban} />
        <StatCard label="On-Time Delivery" value="82%" trend="+6% vs last month" Icon={Target} />
        <StatCard
          label="Budget Utilization"
          value="71.4%"
          trend="$2.32M of $3.25M committed"
          trendTone="neutral"
          Icon={Wallet}
        />
        <StatCard
          label="AI Infra Spend"
          value={`$${projects.reduce((s, p) => s + projectAiSpend(p.id), 0).toLocaleString()}/mo`}
          trend="Across all cloud resources"
          trendTone="neutral"
          Icon={Cpu}
        />
      </section>

      <section className="mt-6 rounded-xl border border-border bg-card">
        <div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Filter projects..."
              className="h-8 w-56 rounded-md border border-border bg-input/60 pl-8 pr-3 text-xs outline-none placeholder:text-muted-foreground/70 focus:border-primary"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {filters.map((f) => (
              <button
                key={f.label}
                className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${f.active
                    ? "bg-foreground text-background"
                    : "border border-border text-muted-foreground hover:text-foreground"
                  }`}
              >
                {f.label} <span className="opacity-60">{f.count}</span>
              </button>
            ))}
          </div>
          <button className="ml-auto flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground transition hover:text-foreground">
            <ListFilter className="h-3.5 w-3.5" /> Sort: Due date
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-[11px] uppercase tracking-wide text-muted-foreground">
                <th className="px-4 py-3 font-medium">Project</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Progress</th>
                <th className="px-4 py-3 font-medium">Phase</th>
                <th className="px-4 py-3 font-medium">Budget</th>
                <th className="px-4 py-3 font-medium">AI Infra</th>
                <th className="px-4 py-3 font-medium">Team</th>
                <th className="px-4 py-3 font-medium">Due</th>
                <th className="px-4 py-3 font-medium">Owner</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => {
                const aiSpend = projectAiSpend(p.id);
                const totalSpend = p.peopleSpend + aiSpend;
                const pct = Math.round((totalSpend / p.budgetTotal) * 100);
                const budgetStr = `$${(totalSpend / 1000).toFixed(0)}K / $${(p.budgetTotal / 1000).toFixed(0)}K`;
                return (
                  <tr
                    key={p.name}
                    className="border-b border-border/60 transition hover:bg-secondary/40"
                  >
                    <td className="px-4 py-3">
                      <Link
                        to="/project/$projectId"
                        params={{ projectId: p.id }}
                        className="group"
                      >
                        <div className="font-medium group-hover:text-primary group-hover:underline transition">{p.name}</div>
                        <div className="text-xs text-muted-foreground">{p.tag}</div>
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <Pill tone={p.tone}>{p.status}</Pill>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-24">
                          <ProgressBar value={p.progress} />
                        </div>
                        <span className="text-xs text-muted-foreground">{p.progress}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{p.phase}</td>
                    <td className="px-4 py-3">
                      <div className="text-xs font-mono">{budgetStr}</div>
                      <div className="mt-1 w-24">
                        <ProgressBar value={pct} tone={pct > 90 ? "dark" : "primary"} />
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {aiSpend > 0 ? (
                        <div className="flex flex-col gap-0.5">
                          <span className="text-xs font-semibold text-primary">${aiSpend.toLocaleString()}/mo</span>
                          <Link
                            to="/ai-deployments"
                            className="text-[10px] text-muted-foreground hover:text-primary hover:underline"
                          >
                            View resources →
                          </Link>
                        </div>
                      ) : (
                        <span className="text-[11px] text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex -space-x-1.5">
                        {p.team.map((m) => (
                          <Avatar key={m} name={m} size="sm" />
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{p.dueDate}</td>
                    <td className="px-4 py-3 text-xs">{p.owner}</td>
                    <td className="px-4 py-3">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="rounded-md p-1.5 text-muted-foreground transition hover:bg-secondary hover:text-foreground cursor-pointer outline-none">
                            <MoreHorizontal className="h-4 w-4" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-52 bg-[#07090e] border border-border shadow-2xl rounded-xl p-2.5 text-xs z-50 space-y-2.5">
                          <div>
                            <DropdownMenuItem asChild>
                              <Link
                                to="/project/$projectId"
                                params={{ projectId: p.id }}
                                className="w-full flex items-center px-2.5 py-1.5 rounded-lg text-foreground hover:bg-secondary cursor-pointer transition"
                              >
                                <span className="font-semibold">View details</span>
                              </Link>
                            </DropdownMenuItem>
                          </div>
                          
                          <div className="border-t border-border/50 pt-2.5">
                            <div className="px-2.5 pb-1 text-[10px] font-bold text-rose-500 uppercase tracking-wider">
                              Danger Zone
                            </div>
                            <div className="space-y-1.5 mt-1">
                              <DropdownMenuItem className="p-0 hover:bg-transparent focus:bg-transparent">
                                <button className="w-full text-center px-2 py-1.5 rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-500 text-xs font-semibold hover:bg-rose-500/20 cursor-pointer transition">
                                  Archive Project
                                </button>
                              </DropdownMenuItem>
                              <DropdownMenuItem className="p-0 hover:bg-transparent focus:bg-transparent">
                                <button className="w-full text-center px-2 py-1.5 rounded-lg border border-rose-500 bg-rose-500 text-white text-xs font-semibold hover:bg-rose-600 cursor-pointer transition">
                                  Delete Project
                                </button>
                              </DropdownMenuItem>
                            </div>
                          </div>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-4 py-3 text-xs text-muted-foreground">
          <span>Showing 8 of 18 projects</span>
          <div className="flex items-center gap-1">
            <button className="rounded-md border border-border px-2.5 py-1 transition hover:text-foreground">
              Prev
            </button>
            <button className="rounded-md bg-foreground px-2.5 py-1 text-background">1</button>
            <button className="rounded-md border border-border px-2.5 py-1 transition hover:text-foreground">
              2
            </button>
            <button className="rounded-md border border-border px-2.5 py-1 transition hover:text-foreground">
              3
            </button>
            <button className="rounded-md border border-border px-2.5 py-1 transition hover:text-foreground">
              Next
            </button>
          </div>
        </div>
      </section>
    </WorkspacePage>
  );
}
