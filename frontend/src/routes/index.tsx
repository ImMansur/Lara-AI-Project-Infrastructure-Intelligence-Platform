import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { LaraLogo as BuildrLogo } from "@/components/buildr-logo";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: LoginPage,
  head: () => ({
    meta: [
      { title: "Sign in — Lara Tech" },
      { name: "description", content: "Sign in to your Lara Tech workspace." },
    ],
  }),
});

function LoginPage() {
  const [showPw, setShowPw] = useState(false);

  return (
    <main className="relative min-h-screen aurora-bg text-white">
      {/* Animated background orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="aurora-orb orb-a"
          style={{
            width: 520,
            height: 520,
            left: "-8%",
            top: "10%",
            background: "oklch(0.78 0.16 205 / 0.35)",
          }}
        />
        <div
          className="aurora-orb orb-b"
          style={{
            width: 420,
            height: 420,
            right: "-6%",
            top: "35%",
            background: "oklch(0.72 0.14 220 / 0.28)",
          }}
        />
        <div
          className="aurora-orb orb-c"
          style={{
            width: 380,
            height: 380,
            left: "30%",
            bottom: "-10%",
            background: "oklch(0.78 0.16 205 / 0.22)",
          }}
        />

        {/* Glowing circuit traces & AI neural constellation at bottom left (low opacity for background) */}
        <div className="absolute bottom-0 left-0 w-[45vw] h-[45vw] max-w-[550px] max-h-[550px] opacity-[0.08] pointer-events-none text-primary animate-circuit-drift">
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="circuit-line-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0073e6" />
                <stop offset="50%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#5ce1e6" />
              </linearGradient>
              <radialGradient id="core-glow" cx="40%" cy="80%" r="40%">
                <stop offset="0%" stopColor="#5ce1e6" stopOpacity="0.8" />
                <stop offset="40%" stopColor="#0073e6" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
              <filter id="circuit-glow" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Core glow background */}
            <circle cx="80" cy="150" r="50" fill="url(#core-glow)" />

            {/* AI Constellation / Knowledge Graph Connecting Dotted Lines */}
            <g stroke="url(#circuit-line-grad)" strokeWidth="0.75" opacity="0.3" strokeDasharray="3 3">
              <line x1="20" y1="130" x2="60" y2="110" />
              <line x1="60" y1="110" x2="100" y2="160" />
              <line x1="80" y1="130" x2="110" y2="110" />
              <line x1="130" y1="130" x2="160" y2="130" />
              <line x1="150" y1="110" x2="170" y2="90" />
            </g>

            {/* Static background lines (faint) */}
            <g stroke="url(#circuit-line-grad)" strokeWidth="1" opacity="0.4" strokeLinecap="round">
              <path d="M 0,160 L 50,160 L 80,130 L 130,130 L 150,110 L 200,110" />
              <path d="M 0,180 L 60,180 L 90,150 L 140,150 L 160,130 L 200,130" />
              <path d="M 30,200 L 70,160 L 100,160 L 120,140 L 180,140" />
              <path d="M 0,130 L 30,130 L 50,150 L 90,150 L 110,130 L 160,130" />
              <path d="M 0,90 L 40,90 L 60,110 L 110,110 L 130,90 L 170,90" />
              <path d="M 50,200 L 90,160 L 120,160" />
              <path d="M 110,200 L 140,170 L 200,170" />
            </g>

            {/* Data Pulses (small glowing dots traveling along paths) */}
            <g filter="url(#circuit-glow)">
              {/* Pulse 1 */}
              <circle r="3.5" fill="#5ce1e6" opacity="0.3">
                <animateMotion dur="3.5s" repeatCount="indefinite" path="M 0,160 L 50,160 L 80,130 L 130,130 L 150,110 L 200,110" />
              </circle>
              <circle r="2" fill="#5ce1e6">
                <animateMotion dur="3.5s" repeatCount="indefinite" path="M 0,160 L 50,160 L 80,130 L 130,130 L 150,110 L 200,110" />
              </circle>
              <circle r="1" fill="#ffffff">
                <animateMotion dur="3.5s" repeatCount="indefinite" path="M 0,160 L 50,160 L 80,130 L 130,130 L 150,110 L 200,110" />
              </circle>

              {/* Pulse 2 */}
              <circle r="3.5" fill="#38bdf8" opacity="0.3">
                <animateMotion dur="4.2s" repeatCount="indefinite" path="M 0,180 L 60,180 L 90,150 L 140,150 L 160,130 L 200,130" />
              </circle>
              <circle r="2" fill="#38bdf8">
                <animateMotion dur="4.2s" repeatCount="indefinite" path="M 0,180 L 60,180 L 90,150 L 140,150 L 160,130 L 200,130" />
              </circle>

              {/* Pulse 3 */}
              <circle r="2" fill="#5ce1e6">
                <animateMotion dur="3.8s" repeatCount="indefinite" path="M 30,200 L 70,160 L 100,160 L 120,140 L 180,140" />
              </circle>

              {/* Pulse 4 */}
              <circle r="3.5" fill="#0073e6" opacity="0.3">
                <animateMotion dur="4.8s" repeatCount="indefinite" path="M 0,90 L 40,90 L 60,110 L 110,110 L 130,90 L 170,90" />
              </circle>
              <circle r="2" fill="#0073e6">
                <animateMotion dur="4.8s" repeatCount="indefinite" path="M 0,90 L 40,90 L 60,110 L 110,110 L 130,90 L 170,90" />
              </circle>
            </g>

            {/* Glowing nodes / knowledge graph points (very slow 14s-22s pulsing loops) */}
            <g fill="#5ce1e6" filter="url(#circuit-glow)">
              <circle cx="80" cy="130" r="3.5">
                <animate attributeName="opacity" values="0.4;1;0.4" dur="14s" repeatCount="indefinite" />
              </circle>
              <circle cx="130" cy="130" r="3.5" />
              <circle cx="150" cy="110" r="3.5">
                <animate attributeName="opacity" values="1;0.3;1" dur="18s" repeatCount="indefinite" />
              </circle>
              <circle cx="90" cy="150" r="3" />
              <circle cx="140" cy="150" r="3">
                <animate attributeName="opacity" values="0.3;1;0.3" dur="22s" repeatCount="indefinite" />
              </circle>
              <circle cx="160" cy="130" r="3" />
              <circle cx="60" cy="110" r="2.5" />
              <circle cx="110" cy="110" r="2.5">
                <animate attributeName="opacity" values="0.2;0.9;0.2" dur="16s" repeatCount="indefinite" />
              </circle>
              <circle cx="130" cy="90" r="2.5" />
            </g>
          </svg>
        </div>
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col-reverse items-center gap-12 px-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:py-16">
        {/* Left: brand + tagline */}
        <section className="w-full max-w-[640px] text-white">
          {/* Reduced logo size by another 10% to prevent headline competition */}
          <BuildrLogo className="text-5xl md:text-6xl text-white" />

          <h1 className="mt-10 font-display text-4xl font-semibold leading-[1.1] md:text-[52px] text-white">
            AI Project Management
            <br />
            <span className="bg-gradient-to-r from-[#5ce1e6] via-[#38bdf8] to-[#0073e6] bg-clip-text text-transparent">
              Intelligence Platform
            </span>
          </h1>

          {/* Increased body text size and line height for high-res monitors */}
          <p className="mt-6 max-w-xl text-[19px] leading-relaxed text-white/75 md:text-[22px] md:leading-[1.7]">
            Unify project intelligence and AI infrastructure governance within a single platform.
          </p>

          <div className="mt-10 h-px w-28 bg-gradient-to-r from-[#5ce1e6] via-[#38bdf8]/60 to-transparent" />
        </section>

        {/* Right: sign-in card */}
        <section className="relative w-full max-w-[400px] flex justify-center lg:justify-end">
          {/* Subtle blue ambient background glow behind the card */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 w-[450px] h-[450px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,_rgba(0,115,230,0.14)_0%,_transparent_70%)] blur-3xl z-0" />

          {/* Premium Login Card (optimized frosted glass: 5-10% transparency, stronger blur, soft inner highlight, edge glow) */}
          <div className="relative w-full max-w-[400px] rounded-[24px] border border-[#5ce1e6]/38 bg-[#020408]/40 p-7 md:p-8 shadow-[0_25px_65px_-15px_rgba(0,0,0,0.9),_0_0_50px_rgba(92, 225, 230, 0.16),_inset_0_1.5px_1.5px_rgba(255,255,255,0.22)] backdrop-blur-[48px] text-white z-10">
            <div className="flex flex-col items-center text-center">
              <BuildrLogo className="text-[30px]" />
              <h2 className="mt-6 font-display text-xl font-bold text-white tracking-tight">Welcome back</h2>
              <p className="mt-1 text-xs text-white/50 tracking-normal">Sign in to continue to your workspace</p>
            </div>

            <form className="mt-6 space-y-4.5" onSubmit={(e) => e.preventDefault()}>
              <Field label="Email address" htmlFor="email">
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    className="h-[42px] w-full rounded-lg border border-[#1d2433] bg-[#07090d]/90 pl-10 pr-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/30 focus:border-[#00f0ff] focus:ring-2 focus:ring-[#00f0ff]/20 focus:shadow-[0_0_12px_rgba(0,240,255,0.18)]"
                  />
                </div>
              </Field>

              <Field label="Password" htmlFor="password">
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                  <input
                    id="password"
                    type={showPw ? "text" : "password"}
                    placeholder="Enter your password"
                    className="h-[42px] w-full rounded-lg border border-[#1d2433] bg-[#07090d]/90 pl-10 pr-10 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/30 focus:border-[#00f0ff] focus:ring-2 focus:ring-[#00f0ff]/20 focus:shadow-[0_0_12px_rgba(0,240,255,0.18)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-white/40 transition hover:text-white/70"
                    aria-label={showPw ? "Hide password" : "Show password"}
                  >
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <div className="mt-2 text-right">
                  <a href="#" className="text-xs font-semibold text-[#38bdf8] hover:text-[#00d2ff] hover:underline transition">
                    Forgot password?
                  </a>
                </div>
              </Field>

              <Button
                type="submit"
                className="h-[42px] w-full bg-gradient-to-r from-[#0066cc] to-[#00d2ff] text-white text-sm font-semibold rounded-lg hover:opacity-95 transition shadow-[0_4px_20px_rgba(0,210,255,0.18)] border-0 cursor-pointer flex items-center justify-center"
                asChild
              >
                <Link to="/dashboard">Sign in</Link>
              </Button>

              <div className="flex items-center gap-3 text-xs text-white/30 my-4">
                <span className="h-px flex-1 bg-white/5" />
                or
                <span className="h-px flex-1 bg-white/5" />
              </div>

              <button
                type="button"
                className="flex h-[42px] w-full items-center justify-center gap-3 rounded-lg border border-[#1d2433] bg-[#07090d]/40 text-sm font-medium text-white transition hover:bg-[#07090d]/70 cursor-pointer"
              >
                <MicrosoftIcon className="h-4 w-4" />
                Sign in with Microsoft
              </button>

              <p className="pt-2 text-center text-xs text-white/40">
                New to Lara Tech?{" "}
                <a href="#" className="font-semibold text-[#38bdf8] hover:text-[#00d2ff] hover:underline transition">
                  Contact your administrator
                </a>
              </p>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="text-left">
      <label htmlFor={htmlFor} className="block text-xs font-semibold text-white/80 tracking-wide">
        {label}
      </label>
      {children}
    </div>
  );
}

function MicrosoftIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect x="1" y="1" width="10" height="10" fill="#F25022" />
      <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
      <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
      <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
    </svg>
  );
}
