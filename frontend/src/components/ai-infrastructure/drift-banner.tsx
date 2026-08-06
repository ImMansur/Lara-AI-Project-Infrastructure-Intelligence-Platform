import { AlertTriangle, ArrowRight, X } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";

export function DriftBanner({
  title = "Drift detected in Production",
  detail = "1 resource (dev-web-sg) was mutated out-of-band. Reconcile before the next apply.",
  href = "/ai-monitoring",
}: {
  title?: string;
  detail?: string;
  href?: string;
}) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return (
    <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/8 p-4 shadow-[0_0_18px_rgba(245,158,11,0.08)]">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-500">
        <AlertTriangle className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{detail}</p>
      </div>
      <div className="flex items-center gap-1.5">
        <Link
          to={href}
          className="flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-[11px] font-semibold text-amber-500 transition hover:bg-amber-500/20"
        >
          Reconcile
          <ArrowRight className="h-3 w-3" />
        </Link>
        <button
          onClick={() => setDismissed(true)}
          className="rounded-lg p-1.5 text-muted-foreground hover:bg-foreground/8 hover:text-foreground"
          aria-label="Dismiss"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
