import { createFileRoute } from "@tanstack/react-router";
import { Key, RefreshCw, ShieldCheck } from "lucide-react";
import { Pill, WorkspacePage } from "@/components/workspace-page";
import { apiKeys, compliance, regoPolicy } from "@/components/ai-infrastructure/mock-data";

export const Route = createFileRoute("/ai-security")({
  component: AiSecurityPage,
  head: () => ({
    meta: [
      { title: "AI Security & Policy — Lara" },
      {
        name: "description",
        content: "Policy-as-code compliance, vulnerability register, and API key vault for AI infrastructure.",
      },
    ],
  }),
});

const severityPill: Record<string, string> = {
  High: "bg-rose-500/10 text-rose-500 border-rose-500/25",
  Medium: "bg-amber-500/10 text-amber-500 border-amber-500/25",
  Low: "bg-emerald-500/10 text-emerald-500 border-emerald-500/25",
};

const standardStatusPill: Record<string, string> = {
  Passed: "bg-emerald-500/10 text-emerald-500 border-emerald-500/25",
  Warning: "bg-amber-500/10 text-amber-500 border-amber-500/25",
  Failed: "bg-rose-500/10 text-rose-500 border-rose-500/25",
};

function ComplianceRing({ score }: { score: number }) {
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const dash = (score / 100) * circumference;
  return (
    <div className="relative flex h-40 w-40 items-center justify-center">
      <svg viewBox="0 0 140 140" className="h-40 w-40 -rotate-90">
        <circle cx="70" cy="70" r={radius} stroke="var(--border)" strokeWidth="10" fill="none" />
        <circle
          cx="70"
          cy="70"
          r={radius}
          stroke="var(--primary)"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${dash} ${circumference - dash}`}
          className="drop-shadow-[0_0_10px_rgba(255,197,36,0.35)] transition-all duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl font-bold">{score}</span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          / 100
        </span>
      </div>
    </div>
  );
}

function AiSecurityPage() {
  return (
    <WorkspacePage
      activeLabel="Security & Policy"
      title="Security & Policy"
      subtitle="OPA guardrails, vulnerability register, and provider API key vault for every AI workload."
      actions={
        <button className="rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90">
          Run Full Audit
        </button>
      }
    >
      <section className="grid gap-4 xl:grid-cols-[1fr_2fr]">
        <article className="flex flex-col items-center rounded-xl border border-border bg-card p-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Compliance Score
          </p>
          <div className="mt-4">
            <ComplianceRing score={compliance.score} />
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Rolling composite across OPA, Checkov, TFSec & Model Governance frameworks.
          </p>
          <Pill tone="primary">+2 this week</Pill>
        </article>

        <div className="grid gap-4 sm:grid-cols-2">
          {compliance.frameworks.map((f) => {
            const pct = Math.round((f.passed / f.checks) * 100);
            return (
              <article key={f.name} className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      {f.name}
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold">
                      {f.passed}
                      <span className="text-sm font-normal text-muted-foreground">/{f.checks}</span>
                    </p>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-2 text-[11px] text-muted-foreground">
                  {pct}% passing · {f.checks - f.passed} needs attention
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <article className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="border-b border-border px-4 py-3">
            <h2 className="text-sm font-semibold">Standards & Rules</h2>
            <p className="text-[11px] text-muted-foreground">Policy-as-code coverage</p>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-foreground/3 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                <th className="px-4 py-2.5">Standard</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5">Checks</th>
                <th className="px-4 py-2.5">Framework</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {compliance.standards.map((s) => (
                <tr key={s.name}>
                  <td className="px-4 py-2.5 text-xs font-medium">{s.name}</td>
                  <td className="px-4 py-2.5">
                    <span className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase ${standardStatusPill[s.status]}`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-xs text-muted-foreground">{s.checks}</td>
                  <td className="px-4 py-2.5 text-xs font-mono text-muted-foreground">{s.framework}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>

        <article className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="border-b border-border px-4 py-3">
            <h2 className="text-sm font-semibold">Vulnerabilities</h2>
            <p className="text-[11px] text-muted-foreground">Open findings across all resources</p>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-foreground/3 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                <th className="px-4 py-2.5">ID</th>
                <th className="px-4 py-2.5">Severity</th>
                <th className="px-4 py-2.5">Title</th>
                <th className="px-4 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {compliance.vulnerabilities.map((v) => (
                <tr key={v.id}>
                  <td className="px-4 py-2.5 font-mono text-[11px] font-semibold text-primary">{v.id}</td>
                  <td className="px-4 py-2.5">
                    <span className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase ${severityPill[v.severity]}`}>
                      {v.severity}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <div>
                      <p className="text-xs font-medium">{v.title}</p>
                      <p className="text-[10px] font-mono text-muted-foreground">{v.resource}</p>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-[11px] text-muted-foreground">{v.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
      </section>

      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-2">
            <Key className="h-4 w-4 text-primary" />
            <div>
              <h2 className="text-sm font-semibold">API Key Vault</h2>
              <p className="text-[11px] text-muted-foreground">
                Managed provider credentials · rotated on schedule
              </p>
            </div>
          </div>
          <button className="rounded-lg border border-border bg-foreground/3 px-3 py-1.5 text-xs font-semibold hover:bg-foreground/5">
            Add Key
          </button>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-foreground/3 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
              <th className="px-4 py-2.5">Provider</th>
              <th className="px-4 py-2.5">Label</th>
              <th className="px-4 py-2.5">Key</th>
              <th className="px-4 py-2.5">Scope</th>
              <th className="px-4 py-2.5">Rotated</th>
              <th className="px-4 py-2.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {apiKeys.map((k) => (
              <tr key={k.label}>
                <td className="px-4 py-2.5 text-xs font-semibold">{k.provider}</td>
                <td className="px-4 py-2.5 font-mono text-[11px] text-muted-foreground">{k.label}</td>
                <td className="px-4 py-2.5 font-mono text-[11px]">{k.masked}</td>
                <td className="px-4 py-2.5 text-[11px] text-muted-foreground">{k.scope}</td>
                <td className="px-4 py-2.5 text-[11px] text-muted-foreground">{k.lastRotated}</td>
                <td className="px-4 py-2.5 text-right">
                  <button className="inline-flex items-center gap-1.5 rounded-md border border-border bg-foreground/3 px-2 py-1 text-[10px] font-bold uppercase text-muted-foreground hover:bg-foreground/5 hover:text-foreground">
                    <RefreshCw className="h-3 w-3" /> Rotate
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div>
            <h2 className="text-sm font-semibold">Policy-as-Code</h2>
            <p className="text-[11px] text-muted-foreground">infrastructure.rego · read-only</p>
          </div>
          <Pill tone="primary">OPA v0.68</Pill>
        </div>
        <pre className="overflow-x-auto bg-black/60 p-4 text-[12px] leading-relaxed text-slate-200 scrollbar-thin">
          <code className="font-mono">{regoPolicy}</code>
        </pre>
      </section>
    </WorkspacePage>
  );
}
