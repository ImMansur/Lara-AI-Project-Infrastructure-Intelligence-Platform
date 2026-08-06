import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Play, Terminal as TerminalIcon, Trash2 } from "lucide-react";
import { terminalLogPool } from "./mock-data";

type Log = { type: "info" | "success" | "warning"; text: string };

const initialLogs: Log[] = terminalLogPool.slice(0, 4);

export function TerminalConsole({ label = "System Console" }: { label?: string }) {
  const [open, setOpen] = useState(false);
  const [logs, setLogs] = useState<Log[]>(initialLogs);
  const scrollRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(4);

  useEffect(() => {
    if (!open) return;
    const id = setInterval(() => {
      setLogs((prev) => {
        const next = [...prev, terminalLogPool[indexRef.current % terminalLogPool.length]];
        indexRef.current += 1;
        return next.slice(-40);
      });
    }, 2000);
    return () => clearInterval(id);
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <section
      className={`mt-6 overflow-hidden rounded-xl border border-border bg-card transition-[height] duration-300 ${
        open ? "h-80" : "h-11"
      }`}
    >
      <div
        onClick={() => setOpen((o) => !o)}
        className="flex h-11 cursor-pointer items-center justify-between border-b border-border/60 bg-foreground/3 px-4 hover:bg-foreground/5"
      >
        <div className="flex items-center gap-3">
          <TerminalIcon className="h-3.5 w-3.5 text-primary" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            {label}
          </span>
          <span className="rounded bg-primary/15 px-1.5 py-0.25 font-mono text-[9px] font-bold uppercase text-primary">
            {open ? "streaming" : "stdout"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLogs(initialLogs);
              indexRef.current = 4;
            }}
            className="rounded p-1 text-muted-foreground hover:bg-foreground/8 hover:text-foreground"
            aria-label="Clear logs"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={(e) => e.stopPropagation()}
            className="rounded p-1 text-muted-foreground hover:bg-foreground/8 hover:text-foreground"
            aria-label="Play"
          >
            <Play className="h-3.5 w-3.5" />
          </button>
          {open ? (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
      </div>
      <div
        ref={scrollRef}
        className="h-[calc(100%-44px)] overflow-y-auto bg-black/60 p-4 font-mono text-[12px] leading-relaxed scrollbar-thin"
      >
        {logs.map((log, i) => (
          <div key={i} className="mb-0.5 flex gap-3">
            <span className="w-6 shrink-0 select-none text-white/25">{String(i + 1).padStart(2, "0")}</span>
            <span
              className={
                log.type === "success"
                  ? "text-emerald-400"
                  : log.type === "warning"
                    ? "text-amber-400"
                    : "text-sky-300"
              }
            >
              {log.type === "success" ? "✔" : log.type === "warning" ? "!" : "ℹ"}
            </span>
            <span className="text-slate-200">{log.text}</span>
          </div>
        ))}
        <div className="mt-1 flex gap-3 animate-pulse">
          <span className="w-6 select-none text-white/25">{String(logs.length + 1).padStart(2, "0")}</span>
          <span className="text-primary">_</span>
        </div>
      </div>
    </section>
  );
}
