import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Pill } from "@/components/workspace-page";
import { ProjectPill } from "./project-pill";
import { CheckCircle2, Circle, Clock, Terminal } from "lucide-react";
import { deployments, type DeploymentRow, type DeploymentStatus } from "./mock-data";

const statusPill: Record<DeploymentStatus, string> = {
  Healthy: "bg-emerald-500/10 text-emerald-500 border-emerald-500/25",
  "In Progress": "bg-sky-500/10 text-sky-400 border-sky-500/25",
  "Drift Detected": "bg-amber-500/10 text-amber-500 border-amber-500/25",
  Failed: "bg-rose-500/10 text-rose-500 border-rose-500/25",
};

export function DeploymentTable({ rows = deployments }: { rows?: DeploymentRow[] }) {
  const [selected, setSelected] = useState<DeploymentRow | null>(null);
  return (
    <>
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div>
            <h2 className="text-sm font-semibold">Recent Deployments</h2>
            <p className="text-[11px] text-muted-foreground">Click a row to inspect timeline & tfstate</p>
          </div>
          <Pill tone="primary">{rows.length} runs</Pill>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-foreground/3 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Environment</th>
                <th className="px-4 py-3">Stack</th>
                <th className="px-4 py-3">Provider</th>
                <th className="px-4 py-3">Project</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Version</th>
                <th className="px-4 py-3">Last Activity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {rows.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => setSelected(row)}
                  className="cursor-pointer transition hover:bg-primary/4"
                >
                  <td className="px-4 py-3 font-mono text-[12px] font-semibold text-primary">
                    {row.id}
                  </td>
                  <td className="px-4 py-3 text-xs font-medium">{row.env}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-md border border-border bg-foreground/3 px-2 py-0.5 text-[11px] font-semibold">
                      {row.workload}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{row.provider}</td>
                  <td className="px-4 py-3">
                    <ProjectPill id={row.projectId} />
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase ${statusPill[row.status]}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground">
                    {row.version}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-md">
          {selected && <DeploymentDetail row={selected} />}
        </SheetContent>
      </Sheet>
    </>
  );
}

function DeploymentDetail({ row }: { row: DeploymentRow }) {
  const stages = [
    { title: "Validation", time: "10s", state: "done" as const },
    { title: "Terraform Plan", time: "45s", state: "done" as const },
    {
      title: "GPU Provision",
      time: "2m 12s",
      state: (row.status === "In Progress" ? "running" : "done") as "running" | "done",
    },
    {
      title: "Model Load",
      time: "3m 48s",
      state:
        row.status === "In Progress"
          ? ("pending" as const)
          : row.status === "Failed"
            ? ("failed" as const)
            : ("done" as const),
    },
    {
      title: "Health Check",
      time: "1m 04s",
      state:
        row.status === "In Progress" || row.status === "Failed"
          ? ("pending" as const)
          : ("done" as const),
    },
    {
      title: "Endpoint Smoke Test",
      time: "22s",
      state:
        row.status === "Healthy" ? ("done" as const) : ("pending" as const),
    },
  ];
  return (
    <>
      <SheetHeader className="border-b border-border pb-4">
        <SheetTitle className="font-mono text-primary">{row.id}</SheetTitle>
        <SheetDescription>{row.workload} · {row.env} · {row.region}</SheetDescription>
      </SheetHeader>
      <div className="space-y-6 pt-6">
        <div className="grid grid-cols-2 gap-3">
          <MetaTile label="Provider" value={row.provider} />
          <MetaTile label="Region" value={row.region} />
          <MetaTile label="Version" value={row.version} mono />
          <MetaTile label="Owner" value={row.owner} />
        </div>

        {row.projectId && (
          <div className="flex items-center justify-between rounded-lg border border-border bg-foreground/3 px-3 py-2 text-xs">
            <span className="text-muted-foreground">Project</span>
            <ProjectPill id={row.projectId} />
          </div>
        )}

        <section>
          <h4 className="mb-4 border-b border-border pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Timeline
          </h4>
          <ul className="relative space-y-4 pl-6">
            <span className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />
            {stages.map((s) => (
              <li key={s.title} className="relative flex items-center justify-between">
                <span
                  className={`absolute -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-background ${
                    s.state === "done"
                      ? "bg-emerald-500"
                      : s.state === "running"
                        ? "bg-primary animate-pulse"
                        : s.state === "failed"
                          ? "bg-rose-500"
                          : "bg-muted"
                  }`}
                />
                <div className="flex items-center gap-2">
                  {s.state === "done" && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                  {s.state === "running" && <Clock className="h-3.5 w-3.5 text-primary" />}
                  {s.state === "pending" && <Circle className="h-3.5 w-3.5 text-muted-foreground" />}
                  {s.state === "failed" && <Circle className="h-3.5 w-3.5 text-rose-500" />}
                  <span className="text-sm font-medium">{s.title}</span>
                </div>
                <span className="text-[11px] text-muted-foreground">{s.time}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-primary/25 bg-primary/8 p-4">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-primary" />
            <h4 className="text-sm font-semibold">Deployment Summary</h4>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {row.workload} stack deployed to <span className="font-semibold text-foreground">{row.region}</span> with {row.resources} managed resources. Terraform state locked, OPA gatekeeper passed 47 rules.
          </p>
          <button className="mt-4 w-full rounded-lg bg-primary py-2 text-xs font-bold text-primary-foreground transition hover:opacity-90">
            Download tfstate
          </button>
        </section>
      </div>
    </>
  );
}

function MetaTile({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="rounded-lg border border-border bg-foreground/3 p-3">
      <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className={`mt-1 text-sm font-semibold ${mono ? "font-mono" : ""}`}>{value}</p>
    </div>
  );
}
