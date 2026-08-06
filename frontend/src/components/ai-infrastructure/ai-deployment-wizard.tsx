import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertCircle,
  Boxes,
  CheckCircle2,
  ChevronRight,
  Cloud,
  Database,
  Globe,
  Rocket,
  Server,
  Shield,
  Sparkles,
  Zap,
} from "lucide-react";
import { projects } from "@/lib/projects-data";

type Provider = "aws" | "gcp" | "azure" | "multi";
type Workload = "llm" | "rag" | "training" | "vector";

const providers: {
  id: Provider;
  name: string;
  desc: string;
  Icon: typeof Cloud;
}[] = [
  { id: "aws", name: "AWS", desc: "Amazon Web Services", Icon: Cloud },
  { id: "gcp", name: "GCP", desc: "Google Cloud Platform", Icon: Globe },
  { id: "azure", name: "Azure", desc: "Microsoft Azure", Icon: Zap },
  { id: "multi", name: "Multi-Cloud", desc: "Hybrid orchestration", Icon: Boxes },
];

const workloads: { id: Workload; name: string; desc: string; Icon: typeof Sparkles }[] = [
  { id: "llm", name: "LLM Serving", desc: "vLLM / Triton on GPU nodes", Icon: Sparkles },
  { id: "rag", name: "RAG Stack", desc: "Vector store + retriever + endpoint", Icon: Database },
  { id: "training", name: "Training Cluster", desc: "Ray on H100/A100 pool", Icon: Server },
  { id: "vector", name: "Vector Index", desc: "Pinecone / Vertex Matching", Icon: Database },
];

const gpuClasses = [
  { id: "cpu", name: "CPU-only", desc: "General purpose (t3, e2)" },
  { id: "a10", name: "NVIDIA A10", desc: "Inference, small models" },
  { id: "a100", name: "NVIDIA A100 80G", desc: "Mid-scale training + inference" },
  { id: "h100", name: "NVIDIA H100 80G", desc: "Frontier serving + training" },
];

const steps = [
  { id: 1, title: "Provider & Workload", Icon: Cloud },
  { id: 2, title: "Configuration", Icon: Server },
  { id: 3, title: "Review", Icon: Shield },
  { id: 4, title: "Deploy", Icon: Rocket },
] as const;

export function AiDeploymentWizard({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [project, setProject] = useState<string | null>(null);
  const [provider, setProvider] = useState<Provider | null>(null);
  const [workload, setWorkload] = useState<Workload | null>(null);
  const [env, setEnv] = useState("dev");
  const [region, setRegion] = useState("us-east-1");
  const [gpu, setGpu] = useState("a100");
  const [deploying, setDeploying] = useState(false);

  const reset = () => {
    setStep(1);
    setProject(null);
    setProvider(null);
    setWorkload(null);
    setEnv("dev");
    setRegion("us-east-1");
    setGpu("a100");
    setDeploying(false);
  };

  const close = () => {
    onOpenChange(false);
    setTimeout(reset, 300);
  };

  const handleLaunch = () => {
    setDeploying(true);
    setTimeout(() => {
      setDeploying(false);
      close();
    }, 1400);
  };

  const canAdvance = step === 1 ? !!(project && provider && workload) : true;

  return (
    <Dialog open={open} onOpenChange={(o) => (o ? onOpenChange(true) : close())}>
      <DialogContent className="max-w-2xl overflow-hidden p-0">
        <DialogHeader className="border-b border-border bg-foreground/3 px-6 py-4">
          <DialogTitle>New AI Deployment</DialogTitle>
          <DialogDescription>
            Provision an AI stack across AWS · GCP · Azure with policy-as-code guardrails.
          </DialogDescription>
        </DialogHeader>

        {/* Progress */}
        <div className="flex items-center justify-between border-b border-border bg-foreground/2 px-8 py-5">
          {steps.map((s, i) => (
            <div key={s.id} className="relative flex flex-1 flex-col items-center gap-1.5">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                  step >= s.id
                    ? "border-primary bg-primary text-primary-foreground shadow-[0_0_12px_rgba(255,197,36,0.35)]"
                    : "border-border text-muted-foreground"
                }`}
              >
                <s.Icon className="h-4 w-4" />
              </div>
              <span
                className={`text-[10px] font-bold uppercase tracking-wider ${
                  step >= s.id ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {s.title}
              </span>
              {i < steps.length - 1 && (
                <span
                  className={`absolute top-4 left-[calc(50%+18px)] h-[2px] w-[calc(100%-36px)] ${
                    step > s.id ? "bg-primary" : "bg-border"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Body */}
        <div className="min-h-[280px] px-6 py-6">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Project
                </p>
                <select
                  value={project ?? ""}
                  onChange={(e) => setProject(e.target.value || null)}
                  className="w-full rounded-lg border border-border bg-foreground/3 px-3 py-2 text-sm outline-none focus:border-primary/60"
                >
                  <option value="">Select a project…</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Cloud Provider
                </p>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {providers.map((p) => {
                    const Icon = p.Icon;
                    const active = provider === p.id;
                    return (
                      <button
                        key={p.id}
                        onClick={() => setProvider(p.id)}
                        className={`rounded-xl border p-3 text-left transition ${
                          active
                            ? "border-primary bg-primary/10 shadow-[0_0_12px_rgba(255,197,36,0.15)]"
                            : "border-border bg-card hover:border-primary/40"
                        }`}
                      >
                        <Icon className={`h-4 w-4 ${active ? "text-primary" : "text-muted-foreground"}`} />
                        <p className="mt-2 text-sm font-semibold">{p.name}</p>
                        <p className="text-[10px] text-muted-foreground">{p.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  AI Workload Template
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {workloads.map((w) => {
                    const Icon = w.Icon;
                    const active = workload === w.id;
                    return (
                      <button
                        key={w.id}
                        onClick={() => setWorkload(w.id)}
                        className={`flex items-start gap-3 rounded-xl border p-3 text-left transition ${
                          active
                            ? "border-primary bg-primary/10 shadow-[0_0_12px_rgba(255,197,36,0.15)]"
                            : "border-border bg-card hover:border-primary/40"
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                            active ? "bg-primary/20 text-primary" : "bg-foreground/5 text-muted-foreground"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold">{w.name}</p>
                          <p className="text-[11px] text-muted-foreground">{w.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Environment
                </label>
                <div className="mt-2 flex gap-2">
                  {["dev", "staging", "prod"].map((e) => (
                    <button
                      key={e}
                      onClick={() => setEnv(e)}
                      className={`flex-1 rounded-lg border py-2 text-xs font-bold uppercase transition ${
                        env === e
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-muted-foreground hover:border-primary/40"
                      }`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Region
                </label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-border bg-foreground/3 px-3 py-2 text-sm outline-none focus:border-primary/60"
                >
                  <option value="us-east-1">US East (N. Virginia)</option>
                  <option value="us-west-2">US West (Oregon)</option>
                  <option value="us-central1">US Central (Iowa)</option>
                  <option value="eu-central-1">Europe (Frankfurt)</option>
                  <option value="eu-west4">Europe (Netherlands)</option>
                  <option value="ap-southeast-1">Asia Pacific (Singapore)</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Compute Class
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {gpuClasses.map((g) => (
                    <button
                      key={g.id}
                      onClick={() => setGpu(g.id)}
                      className={`rounded-lg border px-3 py-2 text-left text-xs transition ${
                        gpu === g.id
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      <p className="font-semibold">{g.name}</p>
                      <p className="text-[10px] text-muted-foreground">{g.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-3 rounded-xl border border-border bg-foreground/3 p-4">
                <ReviewRow label="Project" value={projects.find((p) => p.id === project)?.name || "—"} />
                <ReviewRow label="Provider" value={providers.find((p) => p.id === provider)?.name || "—"} />
                <ReviewRow label="Workload" value={workloads.find((w) => w.id === workload)?.name || "—"} />
                <ReviewRow label="Environment" value={env} />
                <ReviewRow label="Region" value={region} mono />
                <ReviewRow label="Compute" value={gpuClasses.find((g) => g.id === gpu)?.name || "—"} />
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-primary/25 bg-primary/8 p-3">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">Plan-only first.</span> Terraform will render a plan and OPA will evaluate 47 rules before any apply. You will approve the change set on the next screen.
                </p>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col items-center justify-center gap-4 py-4 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15">
                {deploying ? (
                  <span className="h-8 w-8 animate-spin rounded-full border-2 border-primary/25 border-t-primary" />
                ) : (
                  <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                )}
              </div>
              <div>
                <h3 className="font-display text-xl font-bold">
                  {deploying ? "Launching stack…" : "Ready to Deploy"}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {deploying
                    ? "OPA passed. Terraform apply in flight."
                    : "All configurations validated, state locked."}
                </p>
              </div>
              <button
                onClick={handleLaunch}
                disabled={deploying}
                className="mt-2 rounded-xl bg-primary px-8 py-3 text-sm font-bold text-primary-foreground shadow-[0_0_18px_rgba(255,197,36,0.25)] transition hover:opacity-90 disabled:opacity-50"
              >
                {deploying ? "Deploying…" : "Launch Stack"}
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border bg-foreground/3 px-6 py-3">
          <button
            onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : s))}
            disabled={step === 1}
            className="rounded-lg px-4 py-1.5 text-xs font-semibold text-muted-foreground transition hover:bg-foreground/5 hover:text-foreground disabled:opacity-30"
          >
            Back
          </button>
          {step < 4 ? (
            <button
              onClick={() => canAdvance && setStep((s) => ((s + 1) as 1 | 2 | 3 | 4))}
              disabled={!canAdvance}
              className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground transition hover:opacity-90 disabled:opacity-30"
            >
              Next <ChevronRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              onClick={close}
              className="rounded-lg px-4 py-1.5 text-xs font-semibold text-muted-foreground transition hover:bg-foreground/5 hover:text-foreground"
            >
              Close
            </button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ReviewRow({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex justify-between text-xs">
      <span className="text-muted-foreground">{label}</span>
      <span className={`font-semibold ${mono ? "font-mono" : ""}`}>{value}</span>
    </div>
  );
}
