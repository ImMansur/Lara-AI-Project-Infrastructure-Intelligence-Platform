import { Link } from "@tanstack/react-router";
import { ArrowRight, Cpu, DollarSign, Rocket } from "lucide-react";
import { DeploymentTable } from "@/components/ai-infrastructure/deployment-table";
import { projectDeployments, projectResources, projectAiSpend } from "@/lib/cost-rollup";

export function AiInfraSection({ projectId }: { projectId: string }) {
  const deps = projectDeployments(projectId as Parameters<typeof projectDeployments>[0]);
  const res = projectResources(projectId as Parameters<typeof projectResources>[0]);
  const burn = projectAiSpend(projectId as Parameters<typeof projectAiSpend>[0]);
  const uniqueCategories = [...new Set(res.map((r) => r.category))].length;

  return (
    <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-sm text-foreground">AI Infrastructure</h3>
          <p className="text-[11px] text-muted-foreground">
            Deployments, resources, and costs linked to this project
          </p>
        </div>
        <Link
          to="/ai-resources"
          className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
        >
          Manage in AI Infra <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mb-5 grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-border bg-foreground/3 p-3">
          <div className="mb-1 flex items-center gap-2">
            <Rocket className="h-3.5 w-3.5 text-primary" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Deployments
            </span>
          </div>
          <p className="font-display text-2xl font-bold">{deps.length}</p>
          <p className="text-[11px] text-muted-foreground">
            {deps.filter((d) => d.status === "Healthy").length} healthy
          </p>
        </div>
        <div className="rounded-xl border border-border bg-foreground/3 p-3">
          <div className="mb-1 flex items-center gap-2">
            <Cpu className="h-3.5 w-3.5 text-sky-400" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Resources
            </span>
          </div>
          <p className="font-display text-2xl font-bold">{res.length}</p>
          <p className="text-[11px] text-muted-foreground">{uniqueCategories} types</p>
        </div>
        <div className="rounded-xl border border-border bg-foreground/3 p-3">
          <div className="mb-1 flex items-center gap-2">
            <DollarSign className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Monthly Burn
            </span>
          </div>
          <p className="font-display text-2xl font-bold">${burn.toLocaleString()}</p>
          <p className="text-[11px] text-muted-foreground">AI infra only</p>
        </div>
      </div>

      {deps.length > 0 ? (
        <DeploymentTable rows={deps} />
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-10 text-center">
          <Rocket className="mb-2 h-8 w-8 text-muted-foreground/40" />
          <p className="text-sm font-medium text-muted-foreground">No deployments linked to this project</p>
          <Link
            to="/ai-deployments"
            className="mt-2 text-xs font-semibold text-primary hover:underline"
          >
            Create first deployment →
          </Link>
        </div>
      )}
    </section>
  );
}
