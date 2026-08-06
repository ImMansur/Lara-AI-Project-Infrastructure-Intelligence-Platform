import type { ReactNode } from "react";
import { useState, useEffect } from "react";
import type { LucideIcon } from "lucide-react";
import {
  AlertOctagon,
  BarChart3,
  Bell,
  Calendar,
  CheckSquare,
  FileText,
  FolderKanban,
  HelpCircle,
  LayoutGrid,
  Menu,
  Network,
  Plug,
  Search,
  Settings,
  Sparkles,
  ChevronDown,
  MessageSquare,
  Users,
  Key,
  Database,
  Activity,
  History,
  ChevronsUpDown,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  Sun,
  Moon,
  Rocket,
  Server,
  ShieldCheck,
  DollarSign,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { LaraLogo } from "@/components/buildr-logo";

// Grouped sections matching high-fidelity layout
const navSections = [
  {
    title: "PROJECTS",
    items: [
      { icon: FolderKanban, label: "Projects", href: "/projects" },
      { icon: CheckSquare, label: "My Tasks", href: "/tasks" },
      { icon: Calendar, label: "Calendar", href: "/calendar" },
      { icon: AlertOctagon, label: "Risks & Issues", href: "/risks-issues" },
    ],
  },
  {
    title: "INTELLIGENCE",
    items: [
      { icon: Sparkles, label: "AI Assistant", href: "/ai-assistant", badge: "New" },
      { icon: FileText, label: "Reports", href: "/reports" },
      { icon: Network, label: "Knowledge Graph", href: "/knowledge-graph" },
      { icon: MessageSquare, label: "Meeting Intelligence", href: "/meetings" },
    ],
  },
  {
    title: "AI INFRASTRUCTURE",
    items: [
      { icon: Server, label: "Overview", href: "/ai-infrastructure" },
      { icon: Database, label: "Resources & Deployments", href: "/ai-deployments" },
      { icon: DollarSign, label: "Cost & Analytics", href: "/ai-cost" },
      { icon: Activity, label: "Monitoring", href: "/ai-monitoring" },
      { icon: ShieldCheck, label: "Security & Policy", href: "/ai-security" },
    ],
  },
  {
    title: "ADMINISTRATION",
    items: [{ icon: Settings, label: "Settings", href: "/settings" }],
  },
] as const;

export function BuildrLogoGroup({ className = "" }: { className?: string }) {
  return <LaraLogo className={`text-[36px] ${className}`} showText={true} />;
}

export function WorkspacePage({
  activeLabel,
  title,
  subtitle,
  actions,
  children,
  onProfileClick,
}: {
  activeLabel: string;
  title: string;
  subtitle: string;
  actions?: ReactNode;
  children?: ReactNode;
  onProfileClick?: () => void;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Sync state on client load
  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    setTheme(isLight ? "light" : "dark");
    const stored = localStorage.getItem("sidebarCollapsed");
    if (stored === "true") setSidebarCollapsed(true);
  }, []);

  const toggleSidebar = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem("sidebarCollapsed", String(next));
      return next;
    });
  };

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    if (nextTheme === "light") {
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    }
  };

  const renderSidebar = (collapsed: boolean) => (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      {/* Logo Section */}
      <div
        className={`border-b border-sidebar-border/50 ${collapsed ? "px-2 py-4 flex justify-center" : "pl-6 pr-5 py-4.5"}`}
      >
        <Link to="/dashboard" aria-label="Go to dashboard" onClick={() => setMobileMenuOpen(false)}>
          {collapsed ? (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center">
              <LaraLogo className="h-9 w-9" showText={false} />
            </div>
          ) : (
            <BuildrLogoGroup />
          )}
        </Link>
      </div>

      {/* Workspace Switcher */}
      {!collapsed && (
        <div className="px-3 pt-4">
          <button className="flex w-full items-center justify-between rounded-lg border border-sidebar-border/80 bg-sidebar-foreground/5 hover:bg-sidebar-foreground/10 px-3 py-2 text-left text-xs transition duration-200 cursor-pointer">
            <div className="flex items-center gap-2.5">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-primary/20 text-[10px] font-bold text-primary">
                L
              </div>
              <div className="leading-tight">
                <div className="font-semibold text-sidebar-foreground">Lara Tech</div>
                <div className="text-[10px] text-muted-foreground">Consulting Division</div>
              </div>
            </div>
            <ChevronsUpDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        </div>
      )}
      {collapsed && (
        <div className="px-2 pt-3 flex justify-center">
          <button
            title="Lara Group · Product Division"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-sidebar-border/80 bg-sidebar-foreground/5 hover:bg-sidebar-foreground/10 text-[10px] font-bold text-primary transition cursor-pointer"
          >
            L
          </button>
        </div>
      )}

      {/* Navigation */}
      <div
        className={`flex-1 overflow-y-auto py-4 space-y-4 scrollbar-thin ${collapsed ? "px-1.5" : "pl-3 pr-2"}`}
      >
        {/* Overview (Dashboard) Item on Top */}
        <div>
          <Link
            to="/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            title={collapsed ? "Overview" : undefined}
            className={`flex w-full items-center rounded-lg text-sm font-medium transition duration-200 border ${collapsed ? "justify-center p-2.5" : "gap-3 px-3 py-2"
              } ${activeLabel === "Overview" || activeLabel === "Dashboard"
                ? `bg-primary/15 border-primary/25 text-primary shadow-[0_0_14px_rgba(92,225,230,0.15)] backdrop-blur-md`
                : "border-transparent text-sidebar-foreground/70 hover:bg-sidebar-foreground/8 hover:text-sidebar-foreground"
              }`}
          >
            <LayoutGrid className="h-4.5 w-4.5 shrink-0" strokeWidth={2} />
            {!collapsed && "Overview"}
          </Link>
        </div>

        {/* Grouped sections */}
        {navSections.map((section) => (
          <div key={section.title} className="space-y-1.5 pt-1">
            {!collapsed && (
              <h4 className="px-3 text-[9px] font-bold tracking-[0.2em] text-muted-foreground/80 uppercase">
                {section.title}
              </h4>
            )}
            {collapsed && <div className="mx-2 border-t border-sidebar-border/60" />}
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const { icon: Icon, label, href } = item;
                const badge = "badge" in item ? (item as { badge?: string }).badge : undefined;
                const active =
                  label === activeLabel ||
                  (label === "Resources & Deployments" &&
                    (activeLabel === "Deployments" || activeLabel === "AI Resources")) ||
                  (label === "Overview" && activeLabel === "AI Infra Overview");
                return (
                  <Link
                    key={label}
                    to={href}
                    onClick={() => setMobileMenuOpen(false)}
                    title={collapsed ? label : undefined}
                    className={`flex items-center rounded-lg text-[13px] font-medium transition duration-200 border ${collapsed ? "justify-center p-2.5" : "justify-between px-3 py-1.75"
                      } ${active
                        ? `bg-primary/15 border-primary/25 text-primary shadow-[0_0_14px_rgba(92,225,230,0.15)] backdrop-blur-md`
                        : "border-transparent text-sidebar-foreground/70 hover:bg-sidebar-foreground/8 hover:text-sidebar-foreground"
                      }`}
                  >
                    <div className={`flex items-center ${collapsed ? "" : "gap-3"}`}>
                      <Icon className="h-4 w-4 shrink-0 opacity-80" strokeWidth={1.8} />
                      {!collapsed && <span>{label}</span>}
                    </div>
                    {!collapsed && badge && (
                      <span className="rounded bg-primary/20 px-1.5 py-0.25 text-[9px] font-bold tracking-wider text-primary uppercase">
                        {badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer User Info */}
      <div className="border-t border-sidebar-border/50 p-2.5 bg-sidebar-border/20">
        <div
          className={`flex items-center rounded-lg hover:bg-sidebar-foreground/8 p-2 transition duration-200 cursor-pointer ${collapsed ? "justify-center" : "justify-between"
            }`}
          title={collapsed ? "John Doe · Project Manager" : undefined}
        >
          <div className={`flex items-center ${collapsed ? "" : "gap-2.5"}`}>
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              alt="John Doe"
              className="h-7 w-7 rounded-full object-cover shadow-sm shrink-0"
            />
            {!collapsed && (
              <div className="text-left leading-tight">
                <div className="text-xs font-semibold text-sidebar-foreground">John Doe</div>
                <div className="text-[10px] text-muted-foreground">Project Manager</div>
              </div>
            )}
          </div>
          {!collapsed && (
            <Settings className="h-3.5 w-3.5 text-muted-foreground hover:text-sidebar-foreground transition" />
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-full bg-background text-foreground overflow-hidden">
      {/* Sidebar for Desktop */}
      {!sidebarCollapsed && (
        <aside className="hidden w-60 shrink-0 border-r border-sidebar-border bg-sidebar lg:flex flex-col">
          {renderSidebar(false)}
        </aside>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative flex w-64 max-w-xs flex-col bg-sidebar animate-in slide-in-from-left duration-200 z-10">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute right-4 top-4 p-1.5 rounded-lg bg-sidebar-border/40 border border-sidebar-border text-sidebar-foreground cursor-pointer hover:bg-sidebar-border/80"
            >
              <X className="h-4 w-4" />
            </button>
            {renderSidebar(false)}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col h-screen overflow-hidden">
        {/* Top Header Bar */}
        <header className="flex items-center gap-2.5 sm:gap-3 border-b border-border/80 bg-background/60 px-3 py-2.5 sm:px-6 sm:py-3 backdrop-blur-md z-10 shrink-0">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="rounded-lg p-2 bg-foreground/3 border border-border text-muted-foreground hover:bg-foreground/8 hover:text-foreground cursor-pointer lg:hidden shrink-0"
          >
            <Menu className="h-4 w-4" />
          </button>

          {/* Desktop sidebar toggle */}
          <button
            onClick={toggleSidebar}
            title={sidebarCollapsed ? "Open sidebar" : "Close sidebar"}
            className="hidden lg:flex items-center gap-1.5 rounded-lg p-2 bg-foreground/3 border border-border text-muted-foreground hover:bg-foreground/8 hover:text-foreground cursor-pointer transition shrink-0"
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>

          <div className="relative flex-1 min-w-0 max-w-xs sm:max-w-md md:max-w-xl">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 -translate-y-1/2 text-muted-foreground/60" />
            <input
              placeholder="Search..."
              className="h-8 sm:h-9 w-full rounded-lg border border-border bg-foreground/3 pl-8 sm:pl-10 pr-3 sm:pr-4 text-xs outline-none placeholder:text-muted-foreground/50 transition duration-200 focus:border-primary/50 focus:bg-foreground/5 focus:ring-1 focus:ring-primary/20"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 hidden items-center gap-1 rounded bg-foreground/8 px-1.5 py-0.5 text-[9px] font-semibold text-muted-foreground md:flex border border-border">
              <span>⌘</span>
              <span>K</span>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-border bg-foreground/3 text-muted-foreground transition hover:bg-foreground/8 hover:text-foreground cursor-pointer">
              <Sparkles className="h-4 w-4 sm:h-4.5 sm:w-4.5 text-primary drop-shadow-[0_0_8px_rgba(255,197,36,0.3)] animate-pulse" />
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-border bg-foreground/3 text-muted-foreground transition hover:bg-foreground/8 hover:text-foreground cursor-pointer"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4 sm:h-4.5 sm:w-4.5 text-amber-500" />
              ) : (
                <Sun className="h-4 w-4 sm:h-4.5 sm:w-4.5 text-primary drop-shadow-[0_0_8px_rgba(255,197,36,0.3)]" />
              )}
            </button>

            <button className="relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-border bg-foreground/3 text-muted-foreground transition hover:bg-foreground/8 hover:text-foreground cursor-pointer">
              <Bell className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
              <span className="absolute top-1 sm:top-1.5 right-1 sm:right-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-background animate-ping" />
            </button>
            <button className="hidden sm:flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-border bg-foreground/3 text-muted-foreground transition hover:bg-foreground/8 hover:text-foreground cursor-pointer">
              <HelpCircle className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
            </button>

            <button
              onClick={onProfileClick}
              className="flex items-center gap-2 sm:gap-3 rounded-xl border border-border/80 bg-foreground/3 px-2 sm:px-3 py-1 sm:py-1.5 shadow-sm hover:bg-foreground/8 hover:border-border transition duration-150 cursor-pointer text-left"
            >
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                alt="John Doe"
                className="h-6 w-6 sm:h-6.5 sm:w-6.5 rounded-full object-cover shadow-sm shrink-0 border border-foreground/5"
              />
              <div className="hidden text-left leading-tight lg:block">
                <div className="text-xs font-semibold text-foreground">John Doe</div>
                <div className="text-[9px] text-muted-foreground">Project Manager</div>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground hidden lg:block" />
            </button>
          </div>
        </header>

        {/* Content Pane */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 scrollbar-thin">
          <div className="mx-auto max-w-[1600px] space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  {title}
                </h1>
                <p className="mt-1 text-xs text-muted-foreground md:text-sm">{subtitle}</p>
              </div>
              {actions && <div className="flex items-center gap-2">{actions}</div>}
            </div>

            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export function StatCard({
  label,
  value,
  trend,
  trendTone = "positive",
  Icon,
}: {
  label: string;
  value: string | number;
  trend: string;
  trendTone?: "positive" | "negative" | "neutral";
  Icon?: LucideIcon;
}) {
  return (
    <article className="rounded-xl border border-border bg-card p-4.5 shadow-sm glass-card glass-card-hover kpi-glow">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
            {label}
          </p>
          <p className="mt-1.5 font-display text-2xl font-bold tracking-tight text-foreground">
            {value}
          </p>
          <p
            className={`mt-1.5 text-xs font-medium ${trendTone === "positive"
              ? "text-primary flex items-center gap-1"
              : "text-muted-foreground"
              }`}
          >
            {trend}
          </p>
        </div>
        {Icon && (
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 text-primary shadow-[0_0_12px_rgba(255,197,36,0.1)]">
            <Icon className="h-4.5 w-4.5" strokeWidth={2} />
          </span>
        )}
      </div>
    </article>
  );
}

export function Pill({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "primary" | "neutral" | "dark" | "outline";
}) {
  const map = {
    primary: "bg-primary/15 text-primary border border-primary/25",
    neutral: "bg-white/5 text-muted-foreground border border-white/10",
    dark: "bg-white text-black border border-white",
    outline: "bg-transparent text-muted-foreground border border-dashed border-white/10",
  } as const;
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-medium ${map[tone]}`}
    >
      {children}
    </span>
  );
}

export function ProgressBar({
  value,
  tone = "primary",
}: {
  value: number;
  tone?: "primary" | "dark";
}) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5 border border-white/5">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{
          width: `${value}%`,
          background: tone === "dark" ? "var(--foreground)" : "var(--primary)",
        }}
      />
    </div>
  );
}

const avatarMap: Record<string, string> = {
  "John Doe":
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  "Michael Brown":
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80",
  "Emily Davis":
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  "David Wilson":
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  "Sarah Johnson":
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  "James Carter":
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80",
  "Emma Lee":
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  "Robert Smith":
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
};

export function Avatar({ name, size = "md" }: { name: string; size?: "sm" | "md" }) {
  const dim = size === "sm" ? "h-6 w-6" : "h-7.5 w-7.5";
  if (avatarMap[name]) {
    return (
      <img
        src={avatarMap[name]}
        alt={name}
        title={name}
        className={`${dim} rounded-full object-cover shadow-sm border-2 border-[#07090e] shrink-0`}
      />
    );
  }
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const textDim = size === "sm" ? "text-[8.5px] tracking-tight" : "text-[10px]";
  return (
    <span
      title={name}
      className={`inline-flex ${dim} ${textDim} shrink-0 items-center justify-center rounded-full border-2 border-[#07090e] bg-[#0f172a] font-bold text-[#5ce1e6] shadow-sm`}
    >
      {initials}
    </span>
  );
}
