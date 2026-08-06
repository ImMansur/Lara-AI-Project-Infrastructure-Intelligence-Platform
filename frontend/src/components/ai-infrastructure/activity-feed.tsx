import {
  AlertTriangle,
  DollarSign,
  RefreshCw,
  Rocket,
  Settings2,
  ShieldCheck,
} from "lucide-react";
import { activityFeed, type ActivityEvent } from "./mock-data";

const kindMeta: Record<
  ActivityEvent["kind"],
  { Icon: typeof Rocket; className: string; label: string }
> = {
  deploy: { Icon: Rocket, className: "bg-primary/15 text-primary", label: "Deploy" },
  policy: { Icon: ShieldCheck, className: "bg-emerald-500/15 text-emerald-500", label: "Policy" },
  drift: { Icon: AlertTriangle, className: "bg-amber-500/15 text-amber-500", label: "Drift" },
  cost: { Icon: DollarSign, className: "bg-sky-500/15 text-sky-400", label: "Cost" },
  config: { Icon: Settings2, className: "bg-white/8 text-muted-foreground", label: "Config" },
};

export function ActivityFeed() {
  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <h2 className="text-sm font-semibold">Activity Feed</h2>
          <p className="text-[11px] text-muted-foreground">Live infra events across all clouds</p>
        </div>
        <button className="rounded-md p-1 text-muted-foreground hover:bg-foreground/8 hover:text-foreground">
          <RefreshCw className="h-3.5 w-3.5" />
        </button>
      </div>
      <ul className="flex-1 divide-y divide-border/60 overflow-y-auto scrollbar-thin">
        {activityFeed.map((e) => {
          const meta = kindMeta[e.kind];
          const Icon = meta.Icon;
          return (
            <li key={e.id} className="flex items-start gap-3 px-4 py-3">
              <span
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${meta.className}`}
              >
                <Icon className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs">
                  <span className="font-semibold text-foreground">{e.actor}</span>
                  <span className="text-muted-foreground"> {e.action} </span>
                  <span className="font-medium text-foreground">{e.target}</span>
                </p>
                <div className="mt-1 flex items-center gap-2 text-[10px] text-muted-foreground">
                  <span className="rounded bg-foreground/5 px-1.5 py-0.25 font-semibold uppercase tracking-wider">
                    {meta.label}
                  </span>
                  <span>{e.time}</span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
