import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Clock, Filter, History, Play, Plus, Rocket, Search } from "lucide-react";
import { StatCard, WorkspacePage } from "@/components/workspace-page";
import { AiDeploymentWizard } from "@/components/ai-infrastructure/ai-deployment-wizard";
import { DeploymentTable } from "@/components/ai-infrastructure/deployment-table";
import { TerminalConsole } from "@/components/ai-infrastructure/terminal-console";
import { deployments } from "@/components/ai-infrastructure/mock-data";
import { projects } from "@/lib/projects-data";

export const Route = createFileRoute("/ai-deployments")({
  component: AiDeploymentsPage,
  head: () => ({
    meta: [
      { title: "AI Deployments — Lara" },
      {
        name: "description",
        content: "Manage and monitor multi-cloud AI infrastructure deployments.",
      },
    ],
  }),
});

function AiDeploymentsPage() {
  const [wizardOpen, setWizardOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [projectFilter, setProjectFilter] = useState("All");

  const filtered = useMemo(() => {
    return deployments.filter((d) => {
      if (projectFilter !== "All" && d.projectId !== projectFilter) return false;
      if (!query) return true;
      const q = query.toLowerCase();
      return (
        d.id.toLowerCase().includes(q) ||
        d.env.toLowerCase().includes(q) ||
        d.provider.toLowerCase().includes(q) ||
        d.workload.toLowerCase().includes(q) ||
        d.owner.toLowerCase().includes(q)
      );
    });
  }, [query, projectFilter]);

  return (
    <WorkspacePage
      activeLabel="Deployments"
      title="AI Deployments"
      subtitle="Every Terraform run across AWS · GCP · Azure — with policy checks, cost forecasts, and drift audits."
      actions={
        <>
          <div className="relative hidden sm:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground/60" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search deployments…"
              className="h-9 w-64 rounded-lg border border-border bg-foreground/3 pl-9 pr-3 text-xs outline-none placeholder:text-muted-foreground/50 focus:border-primary/50"
            />
          </div>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="h-9 rounded-lg border border-border bg-foreground/3 px-2 text-xs outline-none focus:border-primary/50"
          >
            <option value="All">All Projects</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-foreground/3 text-muted-foreground transition hover:bg-foreground/8 hover:text-foreground">
            <Filter className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setWizardOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <Plus className="h-3.5 w-3.5" /> New Deployment
          </button>
        </>
      }
    >
      <div className="flex gap-4 border-b border-border pb-3 mb-6">
        <Link
          to="/ai-deployments"
          className="text-sm font-semibold border-b-2 border-primary pb-1 px-1 text-foreground"
        >
          Deployments
        </Link>
        <Link
          to="/ai-resources"
          className="text-sm text-muted-foreground hover:text-foreground pb-1 px-1 transition duration-200"
        >
          AI Resources
        </Link>
      </div>

      <section className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Successful" value="142" trend="+18 this week" Icon={History} />
        <StatCard
          label="In Progress"
          value="3"
          trend="Avg 4m 12s"
          trendTone="neutral"
          Icon={Play}
        />
        <StatCard label="Avg. Run Time" value="4m 12s" trend="-8% vs last week" Icon={Clock} />
        <StatCard label="Failed" value="2" trend="-3 vs last week" Icon={Rocket} />
      </section>

      <DeploymentTable rows={filtered} />

      <TerminalConsole label="Deploy Stream" />

      <AiDeploymentWizard open={wizardOpen} onOpenChange={setWizardOpen} />
    </WorkspacePage>
  );
}
