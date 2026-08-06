import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Cloud,
  Cpu,
  Database,
  Globe,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Pill, ProgressBar, StatCard, WorkspacePage } from "@/components/workspace-page";
import { ActivityFeed } from "@/components/ai-infrastructure/activity-feed";
import { DriftBanner } from "@/components/ai-infrastructure/drift-banner";
import { dailyBurn, deployments } from "@/components/ai-infrastructure/mock-data";

export const Route = createFileRoute("/ai-infrastructure")({
  component: AiInfrastructurePage,
  head: () => ({
    meta: [
      { title: "AI Infrastructure — Lara" },
      {
        name: "description",
        content:
          "Unified overview of multi-cloud AI infrastructure: model endpoints, GPU clusters, vector databases, cost and policy.",
      },
    ],
  }),
});

const cloudProviders = [
  { name: "AWS", Icon: Cloud, tone: "text-sky-400", status: "online" },
  { name: "GCP", Icon: Globe, tone: "text-rose-400", status: "online" },
  { name: "Azure", Icon: Zap, tone: "text-amber-400", status: "online" },
];

const runtimes = [
  { name: "vLLM", desc: "GPU serving" },
  { name: "Triton", desc: "Model registry" },
  { name: "Ray", desc: "Distributed training" },
  { name: "Bedrock", desc: "Managed models" },
];

const compliance = [
  { label: "IAM Policies", value: 92 },
  { label: "Network Security", value: 85 },
  { label: "Data Encryption", value: 100 },
  { label: "Model Governance", value: 96 },
];

const statusPill: Record<string, string> = {
  Healthy: "bg-emerald-500/10 text-emerald-500 border-emerald-500/25",
  "In Progress": "bg-sky-500/10 text-sky-400 border-sky-500/25",
  "Drift Detected": "bg-amber-500/10 text-amber-500 border-amber-500/25",
  Failed: "bg-rose-500/10 text-rose-500 border-rose-500/25",
};

function AiInfrastructurePage() {
  const recent = deployments.slice(0, 4);
  return (
    <WorkspacePage
      activeLabel="AI Infra Overview"
      title="AI Infrastructure"
      subtitle="Multi-cloud model endpoints, GPU clusters, vector stores — orchestrated by Terraform, governed by OPA."
      actions={
        <>
          <div className="hidden items-center gap-3 rounded-lg border border-border bg-card px-3 py-1.5 lg:flex">
            {cloudProviders.map((p) => (
              <div key={p.name} className="flex items-center gap-1.5 text-[11px] font-semibold">
                <p.Icon className={`h-3.5 w-3.5 ${p.tone}`} />
                {p.name}
                <span className="ml-0.5 h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.6)]" />
              </div>
            ))}
          </div>
          <Link
            to="/ai-deployments"
            className="flex items-center gap-2 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <Rocket className="h-3.5 w-3.5" /> New Deployment
          </Link>
        </>
      }
    >
      <DriftBanner />

      <section className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total AI Resources" value="82" trend="+12% MoM" Icon={Cloud} />
        <div className="relative">
          <span className="absolute -top-2 -right-2 z-10 flex items-center gap-1 rounded-md bg-primary px-1.5 py-0.5 text-[8px] font-bold uppercase text-primary-foreground shadow-[0_0_10px_rgba(255,197,36,0.35)]">
            <Cpu className="h-2.5 w-2.5" /> AI Prediction
          </span>
          <StatCard
            label="Predicted Burn"
            value="$24,180"
            trend="+8.4% next 30d"
            Icon={TrendingUp}
          />
        </div>
        <StatCard label="Endpoint Health" value="98.7%" trend="+0.5% WoW" Icon={Activity} />
        <StatCard label="Policy Compliance" value="94/100" trend="+2 this week" Icon={ShieldCheck} />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.7fr_1fr]">
        <article className="rounded-xl border border-border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold">Cloud Spend · Last 7 Days</h2>
              <p className="text-[11px] text-muted-foreground">Aggregated across AWS, GCP, Azure</p>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
              <select className="rounded-md border border-border bg-foreground/3 px-2 py-1 text-[11px] outline-none">
                <option>All providers</option>
                <option>AWS</option>
                <option>GCP</option>
                <option>Azure</option>
              </select>
            </div>
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyBurn}>
                <defs>
                  <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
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
                <Area
                  type="monotone"
                  dataKey="cost"
                  stroke="var(--primary)"
                  strokeWidth={2}
                  fill="url(#spendGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 border-t border-border pt-3 md:grid-cols-4">
            {runtimes.map((r) => (
              <div key={r.name} className="flex items-center gap-2 rounded-lg border border-border bg-foreground/3 px-3 py-2">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold">{r.name}</p>
                  <p className="text-[10px] text-muted-foreground">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </article>

        <ActivityFeed />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_2fr]">
        <article className="rounded-xl border border-border bg-card p-4">
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-semibold">Security & Compliance</h2>
          </div>
          <ul className="space-y-3.5">
            {compliance.map((c) => (
              <li key={c.label} className="space-y-1.5">
                <div className="flex justify-between text-[11px] font-semibold">
                  <span className="text-muted-foreground">{c.label}</span>
                  <span>{c.value}%</span>
                </div>
                <ProgressBar value={c.value} tone={c.value < 90 ? "dark" : "primary"} />
              </li>
            ))}
          </ul>
          <Link
            to="/ai-security"
            className="mt-5 flex items-center justify-center gap-1.5 rounded-lg border border-border bg-foreground/3 py-2 text-[11px] font-semibold text-muted-foreground transition hover:bg-foreground/5 hover:text-foreground"
          >
            View Security Report <ArrowRight className="h-3 w-3" />
          </Link>
        </article>

        <article className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div>
              <h2 className="text-sm font-semibold">Recent Deployments</h2>
              <p className="text-[11px] text-muted-foreground">4 of {deployments.length} runs</p>
            </div>
            <Link
              to="/ai-deployments"
              className="flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
            >
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-foreground/3 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                <th className="px-4 py-2.5">ID</th>
                <th className="px-4 py-2.5">Stack</th>
                <th className="px-4 py-2.5">Provider</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {recent.map((row) => (
                <tr key={row.id}>
                  <td className="px-4 py-2.5 font-mono text-[11px] font-semibold text-primary">{row.id}</td>
                  <td className="px-4 py-2.5">
                    <span className="rounded-md border border-border bg-foreground/3 px-2 py-0.5 text-[11px] font-semibold">
                      {row.workload}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-xs text-muted-foreground">{row.provider}</td>
                  <td className="px-4 py-2.5">
                    <span className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase ${statusPill[row.status]}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-xs text-muted-foreground">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            <Database className="h-3.5 w-3.5" /> Model Endpoints
          </div>
          <p className="mt-2 font-display text-2xl font-bold">14</p>
          <p className="mt-1 text-[11px] text-muted-foreground">Bedrock · Vertex · Azure OpenAI</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            <Cpu className="h-3.5 w-3.5" /> GPU Nodes
          </div>
          <p className="mt-2 font-display text-2xl font-bold">42</p>
          <p className="mt-1 text-[11px] text-muted-foreground">H100 · A100 · A10 pools</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5" /> Vector Indexes
          </div>
          <p className="mt-2 font-display text-2xl font-bold">9</p>
          <p className="mt-1 text-[11px] text-muted-foreground">Pinecone · Vertex · Azure Search</p>
        </div>
      </section>

      <div className="mt-2">
        <Pill tone="outline">TerraDeploy engine v2.4.0 · connected to remote backend</Pill>
      </div>
    </WorkspacePage>
  );
}
