import { createFileRoute } from "@tanstack/react-router";
import { Avatar, Pill, StatCard, WorkspacePage } from "@/components/workspace-page";
import {
  FileText,
  History,
  Lightbulb,
  MessageSquare,
  Paperclip,
  Send,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/ai-assistant")({
  component: AIAssistantPage,
  head: () => ({
    meta: [
      { title: "AI Assistant — Lara" },
      {
        name: "description",
        content: "Query your project workspace and generate actionable insights.",
      },
    ],
  }),
});

const suggestions = [
  "Summarize this week's portfolio health",
  "Which risks changed severity in the last 7 days?",
  "Draft the client steering agenda",
  "Show blocked tasks by owner",
];

const artifacts = [
  { name: "Executive Weekly Summary", type: "Report draft", when: "Today, 09:02" },
  { name: "R-23 Mitigation Plan", type: "Action plan", when: "Yesterday, 16:41" },
  { name: "Sprint 24 Retro Digest", type: "Meeting summary", when: "Yesterday, 11:20" },
];

const capabilities = [
  {
    Icon: MessageSquare,
    title: "Ask anything",
    detail: "Natural language answers grounded in your workspace data.",
  },
  {
    Icon: Zap,
    title: "Automate follow-ups",
    detail: "Turn answers into tasks, reports, or notifications instantly.",
  },
  {
    Icon: ShieldCheck,
    title: "Cited & auditable",
    detail: "Every answer links back to source meetings, docs, and tasks.",
  },
];

function AIAssistantPage() {
  return (
    <WorkspacePage
      activeLabel="AI Assistant"
      title="AI Assistant"
      subtitle="Natural language insights for planning, risk detection, and execution tracking."
      actions={
        <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium text-muted-foreground transition hover:text-foreground">
          <History className="h-3.5 w-3.5" /> Conversation History
        </button>
      }
    >
      <section className="mt-6 grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <article className="flex flex-col rounded-xl border border-border bg-card">
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15">
              <Sparkles className="h-4 w-4 text-primary" />
            </span>
            <div>
              <h2 className="text-sm font-semibold">Workspace Copilot</h2>
              <p className="text-[11px] text-muted-foreground">
                Grounded in 12 projects · 842 documents · 1,214 meetings
              </p>
            </div>
            <Pill tone="primary">Live</Pill>
          </div>

          <div className="flex-1 space-y-4 px-4 py-4">
            <div className="flex items-start justify-end gap-3">
              <div className="max-w-[75%] rounded-2xl rounded-tr-sm bg-foreground px-4 py-2.5 text-sm text-background">
                Which projects are at risk of missing their Q3 deadlines?
              </div>
              <Avatar name="Mansur Javid" />
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15">
                <Sparkles className="h-4 w-4 text-primary" />
              </span>
              <div className="max-w-[80%] rounded-2xl rounded-tl-sm border border-border bg-secondary/50 px-4 py-3 text-sm">
                <p>Based on current velocity and open blockers, 3 projects are at risk:</p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-muted-foreground">
                  <li>
                    <span className="font-medium text-foreground">Ford Intelligent Insights</span> —
                    telemetry ingestion is 11 days behind due to partner API rate limits.
                  </li>
                  <li>
                    <span className="font-medium text-foreground">AI Advisory Platform</span> —
                    model integration blocked on 2 unresolved data contract issues.
                  </li>
                  <li>
                    <span className="font-medium text-foreground">Benchmark Pipeline</span> — GPU
                    startup optimization (T-118) is the critical path item.
                  </li>
                </ul>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <Pill tone="neutral">Risk register</Pill>
                  <Pill tone="neutral">Sprint 24 board</Pill>
                  <Pill tone="neutral">Steering 09/24 notes</Pill>
                </div>
              </div>
            </div>

            <div className="flex items-start justify-end gap-3">
              <div className="max-w-[75%] rounded-2xl rounded-tr-sm bg-foreground px-4 py-2.5 text-sm text-background">
                Draft a mitigation summary for R-23 I can share with the client.
              </div>
              <Avatar name="Mansur Javid" />
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15">
                <Sparkles className="h-4 w-4 text-primary" />
              </span>
              <div className="max-w-[80%] rounded-2xl rounded-tl-sm border border-border bg-secondary/50 px-4 py-3 text-sm">
                <p>
                  Done — I've drafted a one-page mitigation summary covering root cause, the caching
                  strategy agreed in D-47, revised SLA projections, and a 2-week validation plan.
                </p>
                <button className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium transition hover:bg-secondary">
                  <FileText className="h-3.5 w-3.5 text-primary" /> R-23 Mitigation Summary.docx
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-border p-3">
            <div className="flex flex-wrap gap-1.5 pb-2.5">
              {suggestions.map((s) => (
                <button
                  key={s}
                  className="rounded-full border border-border px-3 py-1 text-[11px] text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-input/60 px-3 py-2">
              <button className="text-muted-foreground transition hover:text-foreground">
                <Paperclip className="h-4 w-4" />
              </button>
              <input
                placeholder="Ask about any project, risk, meeting, or decision..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
              />
              <button className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground transition hover:opacity-90">
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </article>

        <div className="space-y-4">
          <section className="grid grid-cols-2 gap-4">
            <StatCard label="Questions Asked" value="1,274" trend="+94 this week" />
            <StatCard label="Auto Summaries" value="326" trend="+21 this week" />
            <StatCard
              label="Actions Suggested"
              value="189"
              trend="73 accepted"
              trendTone="neutral"
            />
            <StatCard label="Hours Saved" value="41.5" trend="This month" trendTone="neutral" />
          </section>

          <article className="rounded-xl border border-border bg-card p-4">
            <h2 className="text-sm font-semibold">Generated Artifacts</h2>
            <ul className="mt-3 divide-y divide-border/60">
              {artifacts.map((a) => (
                <li key={a.name} className="flex items-center gap-3 py-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-4 w-4 text-primary" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{a.name}</p>
                    <p className="text-xs text-muted-foreground">{a.type}</p>
                  </div>
                  <span className="shrink-0 text-[11px] text-muted-foreground">{a.when}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-primary" />
              <h2 className="text-sm font-semibold">What it can do</h2>
            </div>
            <ul className="mt-3 space-y-3">
              {capabilities.map(({ Icon, title, detail }) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border">
                    <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">{title}</p>
                    <p className="text-xs text-muted-foreground">{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </WorkspacePage>
  );
}
