import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  Cloud,
  DollarSign,
  Globe,
  ShieldAlert,
  Zap,
} from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Pill, StatCard, WorkspacePage } from "@/components/workspace-page";
import { TerminalConsole } from "@/components/ai-infrastructure/terminal-console";
import {
  endpointHealth,
  latencySeries,
  monitoringAlerts,
  providerStatus,
  type EndpointHealth,
  type Provider,
} from "@/components/ai-infrastructure/mock-data";

export const Route = createFileRoute("/ai-monitoring")({
  component: AiMonitoringPage,
  head: () => ({
    meta: [
      { title: "AI Monitoring — Lara" },
      { name: "description", content: "Latency, throughput, error rate and health of every AI endpoint." },
    ],
  }),
});

const providerIcon: Record<Provider, typeof Cloud> = {
  AWS: Cloud,
  GCP: Globe,
  Azure: Zap,
  "Multi-Cloud": Cloud,
};

const providerTone: Record<Provider, string> = {
  AWS: "text-sky-400",
  GCP: "text-rose-400",
  Azure: "text-amber-400",
  "Multi-Cloud": "text-primary",
};

const statusTone: Record<EndpointHealth["status"], string> = {
  Healthy: "bg-emerald-500/10 text-emerald-500 border-emerald-500/25",
  Degraded: "bg-amber-500/10 text-amber-500 border-amber-500/25",
  Down: "bg-rose-500/10 text-rose-500 border-rose-500/25",
};

const alertTone = {
  info: "bg-sky-500/10 text-sky-400 border-sky-500/25",
  warning: "bg-amber-500/10 text-amber-500 border-amber-500/25",
  critical: "bg-rose-500/10 text-rose-500 border-rose-500/25",
} as const;

const alertIcon = {
  Drift: AlertTriangle,
  "Cost anomaly": DollarSign,
  "Health check": Activity,
  "Policy violation": ShieldAlert,
} as const;

function Sparkline({ data }: { data: number[] }) {
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const w = 100;
  const h = 30;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-8 w-full">
      <polyline
        fill="none"
        stroke="var(--primary)"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        points={points}
      />
    </svg>
  );
}

function AiMonitoringPage() {
  return (
    <WorkspacePage
      activeLabel="Monitoring"
      title="AI Monitoring"
      subtitle="Real-time latency, throughput, and health of every model endpoint — across all clouds."
      actions={
        <Pill tone="primary">
          <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.6)]" />
          Live sync active
        </Pill>
      }
    >
      <section className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <StatCard label="p95 Latency" value="312 ms" trend="-14 ms WoW" Icon={Activity} />
        <StatCard label="Tokens / sec" value="4,820" trend="+8% WoW" Icon={Zap} />
        <StatCard label="Error Rate" value="0.6%" trend="-0.2% WoW" Icon={AlertTriangle} />
        <StatCard label="Active Endpoints" value="14" trend="+2 this month" Icon={Cloud} />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.7fr_1fr]">
        <article className="rounded-xl border border-border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold">Endpoint Latency · 24h</h2>
              <p className="text-[11px] text-muted-foreground">p50 (median) vs p95 (tail)</p>
            </div>
            <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-primary" /> p50</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-rose-400" /> p95</span>
            </div>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={latencySeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="t" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis
                  stroke="var(--muted-foreground)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${v}ms`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                />
                <Line type="monotone" dataKey="p50" stroke="var(--primary)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="p95" stroke="#f87171" strokeWidth={2} dot={false} strokeDasharray="4 3" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="rounded-xl border border-border bg-card">
          <div className="border-b border-border px-4 py-3">
            <h2 className="text-sm font-semibold">Cloud Region Status</h2>
            <p className="text-[11px] text-muted-foreground">All monitored regions</p>
          </div>
          <ul className="divide-y divide-border/60">
            {providerStatus.map((p) => {
              const Icon = providerIcon[p.provider];
              return (
                <li key={`${p.provider}-${p.region}`} className="flex items-center justify-between px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Icon className={`h-4 w-4 ${providerTone[p.provider]}`} />
                    <div>
                      <p className="text-xs font-semibold">{p.provider}</p>
                      <p className="text-[10px] text-muted-foreground">{p.region}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        p.status === "Operational"
                          ? "bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.6)]"
                          : "bg-amber-500 shadow-[0_0_6px_rgba(245,158,11,0.6)]"
                      }`}
                    />
                    <span className={`text-[10px] font-bold uppercase ${p.status === "Operational" ? "text-emerald-500" : "text-amber-500"}`}>
                      {p.status}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </article>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold">Endpoint Health</h2>
            <p className="text-[11px] text-muted-foreground">Requests / min · error rate · trend</p>
          </div>
        </div>
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {endpointHealth.map((e) => {
            const Icon = providerIcon[e.provider];
            return (
              <article key={e.name} className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-start justify-between">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          e.status === "Healthy"
                            ? "bg-emerald-500"
                            : e.status === "Degraded"
                              ? "bg-amber-500"
                              : "bg-rose-500"
                        }`}
                      />
                      <p className="truncate font-mono text-sm font-semibold">{e.name}</p>
                    </div>
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Icon className={`h-3 w-3 ${providerTone[e.provider]}`} /> {e.provider} · {e.region}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase ${statusTone[e.status]}`}
                  >
                    {e.status}
                  </span>
                </div>
                <div className="mt-3 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      req/min
                    </p>
                    <p className="font-display text-xl font-bold">{e.requestsPerMin.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      errors
                    </p>
                    <p
                      className={`text-sm font-bold ${
                        e.errorPct > 1 ? "text-amber-500" : "text-emerald-500"
                      }`}
                    >
                      {e.errorPct.toFixed(1)}%
                    </p>
                  </div>
                </div>
                <div className="mt-3">
                  <Sparkline data={e.sparkline} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div>
            <h2 className="text-sm font-semibold">Recent Alerts</h2>
            <p className="text-[11px] text-muted-foreground">Drift · cost · health · policy</p>
          </div>
        </div>
        <ul className="divide-y divide-border/60">
          {monitoringAlerts.map((a) => {
            const Icon = alertIcon[a.kind];
            return (
              <li key={a.id} className="flex items-start gap-3 px-4 py-3">
                <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${alertTone[a.severity]}`}>
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium">{a.title}</p>
                  <div className="mt-1 flex items-center gap-2 text-[10px] text-muted-foreground">
                    <span className="rounded bg-foreground/5 px-1.5 py-0.25 font-semibold uppercase tracking-wider">
                      {a.kind}
                    </span>
                    <span className="font-mono">{a.id}</span>
                    <span>{a.time}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <TerminalConsole label="Live Log Stream" />
    </WorkspacePage>
  );
}
