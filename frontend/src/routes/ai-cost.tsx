import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, ChevronDown, DollarSign, FolderKanban, Sparkles, TrendingDown } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Pill, ProgressBar, WorkspacePage } from "@/components/workspace-page";
import {
  cost,
  dailyBurn,
  environmentBudgets,
  workloadSpend,
} from "@/components/ai-infrastructure/mock-data";
import { projects } from "@/lib/projects-data";
import { spendByProject } from "@/lib/cost-rollup";

export const Route = createFileRoute("/ai-cost")({
  component: AiCostPage,
  head: () => ({
    meta: [
      { title: "AI Cost & Analytics — Lara" },
      {
        name: "description",
        content: "Track AI infra spend across clouds, forecast burn, and surface savings opportunities.",
      },
    ],
  }),
});

const providerColor: Record<string, string> = {
  AWS: "var(--primary)",
  GCP: "#8b5cf6",
  Azure: "#ec4899",
};

const impactPill: Record<string, string> = {
  High: "bg-emerald-500/10 text-emerald-500 border-emerald-500/25",
  Medium: "bg-primary/10 text-primary border-primary/25",
  Low: "bg-white/5 text-muted-foreground border-border",
};

function AiCostPage() {
  return (
    <WorkspacePage
      activeLabel="Cost & Analytics"
      title="Cost & Analytics"
      subtitle="Multi-cloud AI spend, GPU utilization, and rightsizing recommendations."
      actions={
        <>
          <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs font-semibold">
            <Calendar className="h-3.5 w-3.5" /> Last 30 Days <ChevronDown className="h-3 w-3" />
          </button>
          <button className="rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90">
            Generate Report
          </button>
        </>
      }
    >
      <section className="grid gap-4 xl:grid-cols-[1.7fr_1fr]">
        <article className="rounded-xl border border-border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold">Cost Breakdown by Provider</h2>
              <p className="text-[11px] text-muted-foreground">Trailing 30 days · USD</p>
            </div>
            <Pill tone="primary">Total ${cost.totalMonthlyBurn.toLocaleString()}</Pill>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cost.breakdown}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis
                  dataKey="provider"
                  stroke="var(--muted-foreground)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="var(--muted-foreground)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${v}`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="cost" radius={[6, 6, 0, 0]}>
                  {cost.breakdown.map((entry) => (
                    <Cell key={entry.provider} fill={providerColor[entry.provider]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <div className="space-y-4">
          <article className="rounded-xl border border-border bg-card p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Predicted Burn
            </p>
            <div className="mt-2 flex items-end justify-between gap-2">
              <span className="font-display text-3xl font-bold">
                ${cost.totalMonthlyBurn.toLocaleString()}
              </span>
              <span className="flex items-center gap-1 text-xs font-semibold text-emerald-500">
                <TrendingDown className="h-3.5 w-3.5" /> -{cost.wastePercentage}% waste
              </span>
            </div>
            <div className="mt-4">
              <ProgressBar value={100 - cost.wastePercentage} tone="primary" />
            </div>
            <p className="mt-2 text-[11px] text-muted-foreground">
              +{cost.projectedIncrease}% forecast next 30d based on GPU pool auto-scaling
            </p>
          </article>

          <article className="rounded-xl border border-border bg-card p-4">
            <h3 className="text-sm font-semibold">Savings Recommendations</h3>
            <ul className="mt-3 space-y-2.5">
              {cost.savingsRecommendations.map((s) => (
                <li
                  key={s.title}
                  className="rounded-lg border border-border bg-foreground/3 p-3 transition hover:border-primary/40"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{s.title}</p>
                    <span className="text-xs font-bold text-emerald-500">{s.save}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-muted-foreground">{s.desc}</p>
                  <div className="mt-2">
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase ${impactPill[s.impact]}`}
                    >
                      {s.impact} impact
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <article className="rounded-xl border border-border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold">GPU Hours vs Token Throughput</h2>
              <p className="text-[11px] text-muted-foreground">Daily, last 7 days</p>
            </div>
            <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-primary" /> GPU-hours</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-sky-400" /> Tokens (M)</span>
            </div>
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyBurn}>
                <defs>
                  <linearGradient id="gpuGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="tokGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                />
                <Area type="monotone" dataKey="gpuHours" stroke="var(--primary)" strokeWidth={2} fill="url(#gpuGrad)" />
                <Area type="monotone" dataKey="tokens" stroke="#38bdf8" strokeWidth={2} fill="url(#tokGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="rounded-xl border border-border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold">Spend by Workload</h2>
              <p className="text-[11px] text-muted-foreground">Category totals · trailing 30d</p>
            </div>
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={workloadSpend} layout="vertical" margin={{ left: 8, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis
                  type="number"
                  stroke="var(--muted-foreground)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="var(--muted-foreground)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  width={80}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                  formatter={(v: number) => `$${v.toLocaleString()}`}
                />
                <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                  {workloadSpend.map((_, i) => (
                    <Cell
                      key={i}
                      fill={
                        ["var(--primary)", "#8b5cf6", "#10b981", "#ec4899"][i % 4]
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div>
            <h2 className="text-sm font-semibold">Environment Budgets</h2>
            <p className="text-[11px] text-muted-foreground">Monthly caps & utilization</p>
          </div>
          <DollarSign className="h-4 w-4 text-primary" />
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-foreground/3 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
              <th className="px-4 py-3">Environment</th>
              <th className="px-4 py-3">Current Burn</th>
              <th className="px-4 py-3">Monthly Cap</th>
              <th className="px-4 py-3 w-1/3">Utilization</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {environmentBudgets.map((b) => (
              <tr key={b.env}>
                <td className="px-4 py-3 text-sm font-semibold">{b.env}</td>
                <td className="px-4 py-3 text-xs font-mono">${b.burn.toLocaleString()}</td>
                <td className="px-4 py-3 text-xs font-mono text-muted-foreground">
                  ${b.cap.toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <ProgressBar value={b.utilization} tone={b.utilization > 85 ? "dark" : "primary"} />
                    <span className="w-10 text-right text-[11px] font-bold">{b.utilization}%</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <Pill tone={b.utilization > 85 ? "dark" : "primary"}>
                    {b.utilization > 85 ? "Near cap" : "Healthy"}
                  </Pill>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.7fr_1fr]">
        <article className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div>
              <h2 className="text-sm font-semibold">AI Spend by Project</h2>
              <p className="text-[11px] text-muted-foreground">Monthly AI infra cost · linked resources only</p>
            </div>
            <FolderKanban className="h-4 w-4 text-primary" />
          </div>
          <div className="h-[280px] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={spendByProject(projects)} layout="vertical" margin={{ left: 8, right: 24 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis
                  type="number"
                  stroke="var(--muted-foreground)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="var(--muted-foreground)"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  width={140}
                  tickFormatter={(v: string) => v.length > 18 ? v.slice(0, 18) + "…" : v}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                  formatter={(v: number) => [`$${v.toLocaleString()}/mo`, "AI Infra"]}
                />
                <Bar dataKey="aiSpend" radius={[0, 6, 6, 0]}>
                  {spendByProject(projects).map((_, i) => (
                    <Cell key={i} fill={["var(--primary)", "#8b5cf6", "#10b981", "#ec4899", "#38bdf8"][i % 5]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div>
              <h2 className="text-sm font-semibold">AI Budget by Project</h2>
              <p className="text-[11px] text-muted-foreground">Total spend vs budget ceiling</p>
            </div>
          </div>
          <div className="divide-y divide-border/60">
            {spendByProject(projects).map((p) => {
              const totalSpend = p.peopleSpend + p.aiSpend;
              const pct = Math.min(Math.round((totalSpend / p.budgetTotal) * 100), 100);
              return (
                <div key={p.id} className="px-4 py-3">
                  <div className="mb-1 flex items-center justify-between">
                    <Link
                      to="/project/$projectId"
                      params={{ projectId: p.id }}
                      className="text-xs font-semibold hover:text-primary hover:underline truncate max-w-[160px]"
                    >
                      {p.name}
                    </Link>
                    <span className="text-[11px] font-bold text-primary ml-2 shrink-0">
                      +${p.aiSpend.toLocaleString()}/mo
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1">
                      <ProgressBar value={pct} tone={pct > 90 ? "dark" : "primary"} />
                    </div>
                    <span className="text-[10px] text-muted-foreground w-8 text-right">{pct}%</span>
                  </div>
                  <p className="mt-0.5 text-[10px] text-muted-foreground">
                    ${(totalSpend / 1000).toFixed(0)}K of ${(p.budgetTotal / 1000).toFixed(0)}K
                  </p>
                </div>
              );
            })}
          </div>
        </article>
      </section>

      <div className="flex items-center gap-2">
        <Sparkles className="h-3.5 w-3.5 text-primary" />
        <span className="text-[11px] text-muted-foreground">
          Forecasts powered by Lara's AI cost engine — cross-checked with Infracost data.
        </span>
      </div>
    </WorkspacePage>
  );
}
