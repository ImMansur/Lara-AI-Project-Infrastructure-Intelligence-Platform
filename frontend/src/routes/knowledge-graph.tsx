import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, useEffect } from "react";
import { WorkspacePage } from "@/components/workspace-page";
import {
  GitBranch,
  FolderKanban,
  FileText,
  Users,
  Filter,
  LayoutGrid,
  Plus,
  Search,
  SlidersHorizontal,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Maximize2,
  Minus,
  Move,
  AlertTriangle,
  Flag,
  X,
  Scale,
  Users as TeamsIcon,
  Target,
  Sparkles,
  User as UserIcon,
  Building2,
  Crown,
  ArrowUp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const Route = createFileRoute("/knowledge-graph")({
  component: KnowledgeGraphPage,
  head: () => ({
    meta: [
      { title: "Knowledge Graph — Lara" },
      {
        name: "description",
        content:
          "Explore relationships between projects, teams, documents, decisions, and more.",
      },
    ],
  }),
});

// ─────────────────────────────────────────────────────────────
// Types & entity styling
// ─────────────────────────────────────────────────────────────
type EntityKind = "project" | "team" | "document" | "decision" | "risk" | "milestone" | "feature" | "person" | "reporting";

type EntityStyle = {
  label: string;
  Icon: LucideIcon;
  dot: string;
  ring: string;
  bg: string;
  text: string;
  hex: string;
};

const entityStyles: Record<EntityKind, EntityStyle> = {
  project: { label: "Project", Icon: FolderKanban, dot: "bg-info", ring: "border-info", bg: "bg-info/15", text: "text-info", hex: "oklch(0.68 0.14 220)" },
  feature: { label: "Feature", Icon: Sparkles, dot: "bg-primary", ring: "border-primary", bg: "bg-primary/15", text: "text-primary", hex: "oklch(0.82 0.18 90)" },
  team: { label: "Team", Icon: TeamsIcon, dot: "bg-emerald-500", ring: "border-emerald-500", bg: "bg-emerald-500/15", text: "text-emerald-500", hex: "oklch(0.72 0.16 142)" },
  person: { label: "Person", Icon: UserIcon, dot: "bg-cyan-400", ring: "border-cyan-400", bg: "bg-cyan-400/15", text: "text-cyan-400", hex: "oklch(0.78 0.12 210)" },
  reporting: { label: "Reporting", Icon: Building2, dot: "bg-indigo-400", ring: "border-indigo-400", bg: "bg-indigo-400/15", text: "text-indigo-400", hex: "oklch(0.70 0.14 275)" },
  document: { label: "Document", Icon: FileText, dot: "bg-amber-500", ring: "border-amber-500", bg: "bg-amber-500/15", text: "text-amber-500", hex: "oklch(0.82 0.15 75)" },
  decision: { label: "Decision", Icon: Scale, dot: "bg-purple-500", ring: "border-purple-500", bg: "bg-purple-500/15", text: "text-purple-500", hex: "oklch(0.62 0.20 300)" },
  risk: { label: "Risk", Icon: AlertTriangle, dot: "bg-rose-500", ring: "border-rose-500", bg: "bg-rose-500/15", text: "text-rose-500", hex: "oklch(0.65 0.20 20)" },
  milestone: { label: "Milestone", Icon: Flag, dot: "bg-teal-500", ring: "border-teal-500", bg: "bg-teal-500/15", text: "text-teal-500", hex: "oklch(0.72 0.14 190)" },
};

type Status = "In Progress" | "Planned" | "On Track" | "At Risk" | "Off Track" | "Completed" | "Draft" | "Approved" | "Active" | "Open" | "Mitigating" | "Blocked" | "Not Started";

const statusColors: Record<Status, { bg: string; text: string; ring: string; dot: string }> = {
  "In Progress": { bg: "bg-emerald-500/15", text: "text-emerald-500", ring: "border-emerald-500/30", dot: "bg-emerald-500" },
  "Planned": { bg: "bg-info/15", text: "text-info", ring: "border-info/30", dot: "bg-info" },
  "On Track": { bg: "bg-emerald-500/15", text: "text-emerald-500", ring: "border-emerald-500/30", dot: "bg-emerald-500" },
  "At Risk": { bg: "bg-amber-500/15", text: "text-amber-500", ring: "border-amber-500/30", dot: "bg-amber-500" },
  "Off Track": { bg: "bg-rose-500/15", text: "text-rose-500", ring: "border-rose-500/30", dot: "bg-rose-500" },
  "Completed": { bg: "bg-emerald-500/15", text: "text-emerald-500", ring: "border-emerald-500/30", dot: "bg-emerald-500" },
  "Draft": { bg: "bg-white/8", text: "text-muted-foreground", ring: "border-white/10", dot: "bg-muted-foreground" },
  "Approved": { bg: "bg-emerald-500/15", text: "text-emerald-500", ring: "border-emerald-500/30", dot: "bg-emerald-500" },
  "Active": { bg: "bg-info/15", text: "text-info", ring: "border-info/30", dot: "bg-info" },
  "Open": { bg: "bg-rose-500/15", text: "text-rose-500", ring: "border-rose-500/30", dot: "bg-rose-500" },
  "Mitigating": { bg: "bg-amber-500/15", text: "text-amber-500", ring: "border-amber-500/30", dot: "bg-amber-500" },
  "Blocked": { bg: "bg-rose-500/15", text: "text-rose-500", ring: "border-rose-500/30", dot: "bg-rose-500" },
  "Not Started": { bg: "bg-white/8", text: "text-muted-foreground", ring: "border-white/10", dot: "bg-muted-foreground" },
};

// ─────────────────────────────────────────────────────────────
// Entity data
// ─────────────────────────────────────────────────────────────
type Entity = {
  id: string;
  kind: EntityKind;
  label: string;
  sublabel?: string;
  owner?: string;
  ownerInitials?: string;
  status: Status;
  startDate?: string;
  endDate?: string;
  description: string;
  connections: { id: string; relation: string }[];
  // Hierarchy fields
  parentId?: string;  // e.g. project's reporting line, feature's project
  leadId?: string;    // person responsible for this entity
  role?: string;      // for person entities: their role/title
  priority?: "P0" | "P1" | "P2" | "P3"; // for features
  progress?: number;  // 0-100 for features/projects
};

const entities: Record<string, Entity> = {
  // ── PROJECTS ──
  "ai-platform": {
    id: "ai-platform",
    kind: "project",
    label: "AI Platform",
    sublabel: "Modernization",
    owner: "John Doe",
    ownerInitials: "JD",
    status: "In Progress",
    startDate: "Mar 01, 2025",
    endDate: "Dec 31, 2025",
    description: "Modernizing our AI platform to improve scalability, performance, and observability.",
    parentId: "rep-salil",
    leadId: "p-john-doe",
    progress: 62,
    connections: [
      { id: "rep-salil", relation: "reports to" },
      { id: "p-john-doe", relation: "led by" },
      { id: "feat-llm-gateway", relation: "has feature" },
      { id: "feat-observability", relation: "has feature" },
      { id: "feat-model-eval", relation: "has feature" },
      { id: "feat-prompt-registry", relation: "has feature" },
      { id: "eng-team", relation: "delivered by" },
      { id: "ds-team", relation: "collaborates" },
      { id: "prd-v23", relation: "defined in" },
      { id: "gateway-decision", relation: "impacts" },
      { id: "perf-risk", relation: "has risk" },
      { id: "phase2-milestone", relation: "has milestone" },
    ],
  },
  "cloud-migration": {
    id: "cloud-migration",
    kind: "project",
    label: "Cloud Migration",
    sublabel: "Program",
    owner: "Michael Brown",
    ownerInitials: "MB",
    status: "At Risk",
    startDate: "Feb 15, 2025",
    endDate: "Aug 20, 2025",
    description: "Migrate legacy monolith services to a Kubernetes-based multi-region cloud footprint.",
    parentId: "rep-lloyd",
    leadId: "p-michael-brown",
    progress: 44,
    connections: [
      { id: "rep-lloyd", relation: "reports to" },
      { id: "p-michael-brown", relation: "led by" },
      { id: "feat-k8s-platform", relation: "has feature" },
      { id: "feat-multi-region", relation: "has feature" },
      { id: "feat-service-mesh", relation: "has feature" },
      { id: "feat-legacy-decom", relation: "has feature" },
      { id: "devops-team", relation: "delivered by" },
      { id: "eng-team", relation: "collaborates" },
      { id: "migration-doc", relation: "defined in" },
      { id: "region-decision", relation: "impacts" },
      { id: "downtime-risk", relation: "has risk" },
      { id: "phase1-migration", relation: "has milestone" },
    ],
  },
  "mobile-redesign": {
    id: "mobile-redesign",
    kind: "project",
    label: "Mobile App",
    sublabel: "Redesign",
    owner: "Sarah Johnson",
    ownerInitials: "SJ",
    status: "On Track",
    startDate: "Apr 10, 2025",
    endDate: "Aug 10, 2025",
    description: "Full visual and interaction redesign of the customer-facing mobile app with a new design system.",
    parentId: "rep-nishant",
    leadId: "p-sarah-johnson",
    progress: 71,
    connections: [
      { id: "rep-nishant", relation: "reports to" },
      { id: "p-sarah-johnson", relation: "led by" },
      { id: "feat-new-nav", relation: "has feature" },
      { id: "feat-component-lib", relation: "has feature" },
      { id: "feat-onboarding", relation: "has feature" },
      { id: "feat-push-notif", relation: "has feature" },
      { id: "product-team", relation: "delivered by" },
      { id: "design-spec", relation: "defined in" },
      { id: "design-system-decision", relation: "impacts" },
      { id: "usability-risk", relation: "has risk" },
      { id: "beta-milestone", relation: "has milestone" },
    ],
  },
  "bi-reporting": {
    id: "bi-reporting",
    kind: "project",
    label: "BI & Reporting",
    sublabel: "Upgrade",
    owner: "David Wilson",
    ownerInitials: "DW",
    status: "On Track",
    startDate: "Jan 15, 2025",
    endDate: "Jul 15, 2025",
    description: "Replace legacy reporting stack with a modern data warehouse and BI layer.",
    parentId: "rep-ram",
    leadId: "p-david-wilson",
    progress: 78,
    connections: [
      { id: "rep-ram", relation: "reports to" },
      { id: "p-david-wilson", relation: "led by" },
      { id: "feat-warehouse", relation: "has feature" },
      { id: "feat-self-serve", relation: "has feature" },
      { id: "feat-exec-kpi", relation: "has feature" },
      { id: "feat-semantic-layer", relation: "has feature" },
      { id: "ds-team", relation: "delivered by" },
      { id: "eng-team", relation: "collaborates" },
      { id: "reporting-spec", relation: "defined in" },
      { id: "warehouse-decision", relation: "impacts" },
      { id: "data-risk", relation: "has risk" },
      { id: "gold-milestone", relation: "has milestone" },
    ],
  },
  "cybersec": {
    id: "cybersec",
    kind: "project",
    label: "Cybersecurity",
    sublabel: "Enhancement",
    owner: "Emily Davis",
    ownerInitials: "ED",
    status: "Off Track",
    startDate: "Feb 01, 2025",
    endDate: "May 25, 2025",
    description: "Harden application and infrastructure security to meet updated compliance requirements.",
    parentId: "rep-lloyd",
    leadId: "p-emily-davis",
    progress: 34,
    connections: [
      { id: "rep-lloyd", relation: "reports to" },
      { id: "p-emily-davis", relation: "led by" },
      { id: "feat-zero-trust", relation: "has feature" },
      { id: "feat-mfa", relation: "has feature" },
      { id: "feat-secrets-vault", relation: "has feature" },
      { id: "feat-vuln-program", relation: "has feature" },
      { id: "devops-team", relation: "delivered by" },
      { id: "security-audit", relation: "defined in" },
      { id: "zero-trust-decision", relation: "impacts" },
      { id: "compliance-risk", relation: "has risk" },
      { id: "audit-milestone", relation: "has milestone" },
    ],
  },

  // ── TEAMS ──
  "eng-team": {
    id: "eng-team",
    kind: "team",
    label: "Software",
    sublabel: "Team",
    owner: "Michael Brown",
    ownerInitials: "MB",
    status: "Active",
    description: "Software engineering team responsible for core product features, APIs, and front-end development.",
    connections: [
      { id: "ai-platform", relation: "owns" },
      { id: "cloud-migration", relation: "collaborates" },
      { id: "prd-v23", relation: "authored" },
    ],
  },
  "ds-team": {
    id: "ds-team",
    kind: "team",
    label: "Prompt",
    sublabel: "Team",
    owner: "Emily Davis",
    ownerInitials: "ED",
    status: "Active",
    description: "Specialist team responsible for prompt engineering, model tuning, LLM safety, and evaluations.",
    connections: [
      { id: "ai-platform", relation: "collaborates" },
      { id: "bi-reporting", relation: "owns" },
      { id: "perf-risk", relation: "monitors" },
    ],
  },
  "devops-team": {
    id: "devops-team",
    kind: "team",
    label: "Cloud Infrastructure",
    sublabel: "Team",
    owner: "James Carter",
    ownerInitials: "JC",
    status: "Active",
    description: "Platform reliability, cloud infrastructure deployment, Kubernetes, and security hardening.",
    connections: [
      { id: "cloud-migration", relation: "owns" },
      { id: "cybersec", relation: "owns" },
    ],
  },
  "product-team": {
    id: "product-team",
    kind: "team",
    label: "Product",
    sublabel: "Team",
    owner: "Sarah Johnson",
    ownerInitials: "SJ",
    status: "Active",
    description: "Product managers, designers, and user experience researchers shaping product strategy.",
    connections: [
      { id: "mobile-redesign", relation: "owns" },
      { id: "design-spec", relation: "authored" },
    ],
  },

  // ── DOCUMENTS ──
  "prd-v23": {
    id: "prd-v23",
    kind: "document",
    label: "PRD Document",
    sublabel: "v2.3",
    owner: "John Doe",
    ownerInitials: "JD",
    status: "Approved",
    startDate: "Feb 20, 2025",
    description: "Product Requirements Document (v2.3) detailing scope, goals, and success metrics for AI Platform Modernization.",
    connections: [
      { id: "ai-platform", relation: "informs" },
      { id: "eng-team", relation: "authored by" },
    ],
  },
  "arch-diagram": {
    id: "arch-diagram",
    kind: "document",
    label: "Architecture",
    sublabel: "Diagram",
    owner: "Michael Brown",
    ownerInitials: "MB",
    status: "Approved",
    startDate: "Mar 15, 2025",
    description: "System architecture diagram showing services, data flows, and boundaries for the modernized AI platform.",
    connections: [
      { id: "ai-platform", relation: "supports" },
      { id: "gateway-decision", relation: "reflects" },
    ],
  },
  "migration-doc": {
    id: "migration-doc",
    kind: "document",
    label: "Migration Plan",
    sublabel: "v1.4",
    owner: "James Carter",
    ownerInitials: "JC",
    status: "Approved",
    startDate: "Feb 25, 2025",
    description: "Detailed plan for phased cloud migration including rollback strategy and downtime windows.",
    connections: [
      { id: "cloud-migration", relation: "supports" },
      { id: "region-decision", relation: "reflects" },
    ],
  },
  "design-spec": {
    id: "design-spec",
    kind: "document",
    label: "Design Spec",
    sublabel: "Mobile",
    owner: "Sarah Johnson",
    ownerInitials: "SJ",
    status: "Draft",
    description: "Detailed design specification for the mobile app redesign including screens, components, and states.",
    connections: [
      { id: "mobile-redesign", relation: "informs" },
      { id: "product-team", relation: "authored by" },
    ],
  },
  "reporting-spec": {
    id: "reporting-spec",
    kind: "document",
    label: "Reporting Spec",
    sublabel: "v1.0",
    owner: "David Wilson",
    ownerInitials: "DW",
    status: "Approved",
    description: "Specification for the new reporting stack including data models, dashboards, and access controls.",
    connections: [
      { id: "bi-reporting", relation: "informs" },
    ],
  },
  "security-audit": {
    id: "security-audit",
    kind: "document",
    label: "Security Audit",
    sublabel: "Report",
    owner: "Emily Davis",
    ownerInitials: "ED",
    status: "Draft",
    description: "External security audit findings and recommended remediation actions.",
    connections: [
      { id: "cybersec", relation: "informs" },
      { id: "compliance-risk", relation: "identifies" },
    ],
  },

  // ── DECISIONS ──
  "gateway-decision": {
    id: "gateway-decision",
    kind: "decision",
    label: "Use AI Gateway",
    sublabel: "Decision",
    owner: "John Doe",
    ownerInitials: "JD",
    status: "Approved",
    startDate: "Mar 10, 2025",
    description: "Adopt a centralized AI gateway to standardize authentication, routing, and cost control across model providers.",
    connections: [
      { id: "ai-platform", relation: "applies to" },
      { id: "arch-diagram", relation: "reflected in" },
    ],
  },
  "vendor-decision": {
    id: "vendor-decision",
    kind: "decision",
    label: "Vendor Selection",
    sublabel: "Decision",
    owner: "Michael Brown",
    ownerInitials: "MB",
    status: "Approved",
    startDate: "Feb 28, 2025",
    description: "Selected primary model vendor and fallback vendors after RFP and evaluation.",
    connections: [
      { id: "ai-platform", relation: "impacts" },
    ],
  },
  "region-decision": {
    id: "region-decision",
    kind: "decision",
    label: "Multi-Region",
    sublabel: "Deployment",
    owner: "James Carter",
    ownerInitials: "JC",
    status: "Approved",
    description: "Deploy production across three regions with active-active failover.",
    connections: [
      { id: "cloud-migration", relation: "applies to" },
    ],
  },
  "design-system-decision": {
    id: "design-system-decision",
    kind: "decision",
    label: "New Design",
    sublabel: "System",
    owner: "Sarah Johnson",
    ownerInitials: "SJ",
    status: "Approved",
    description: "Adopt a fresh design system based on updated brand guidelines and accessibility standards.",
    connections: [
      { id: "mobile-redesign", relation: "applies to" },
    ],
  },
  "warehouse-decision": {
    id: "warehouse-decision",
    kind: "decision",
    label: "Data Warehouse",
    sublabel: "Choice",
    owner: "David Wilson",
    ownerInitials: "DW",
    status: "Approved",
    description: "Standardize on a single columnar warehouse for analytics workloads.",
    connections: [
      { id: "bi-reporting", relation: "applies to" },
    ],
  },
  "zero-trust-decision": {
    id: "zero-trust-decision",
    kind: "decision",
    label: "Zero-Trust",
    sublabel: "Model",
    owner: "Emily Davis",
    ownerInitials: "ED",
    status: "Approved",
    description: "Move from perimeter-based security to a zero-trust access model across all services.",
    connections: [
      { id: "cybersec", relation: "applies to" },
    ],
  },

  // ── RISKS ──
  "perf-risk": {
    id: "perf-risk",
    kind: "risk",
    label: "Model Performance",
    sublabel: "Risk",
    owner: "Emily Davis",
    ownerInitials: "ED",
    status: "Mitigating",
    description: "Latency and quality regression when moving to new model providers.",
    connections: [
      { id: "ai-platform", relation: "threatens" },
      { id: "ds-team", relation: "monitored by" },
    ],
  },
  "downtime-risk": {
    id: "downtime-risk",
    kind: "risk",
    label: "Migration",
    sublabel: "Downtime",
    owner: "James Carter",
    ownerInitials: "JC",
    status: "Open",
    description: "Potential downtime during cutover windows affecting customer traffic.",
    connections: [
      { id: "cloud-migration", relation: "threatens" },
    ],
  },
  "usability-risk": {
    id: "usability-risk",
    kind: "risk",
    label: "Usability",
    sublabel: "Regression",
    owner: "Sarah Johnson",
    ownerInitials: "SJ",
    status: "Mitigating",
    description: "New design system may cause temporary usability regressions for existing users.",
    connections: [
      { id: "mobile-redesign", relation: "threatens" },
    ],
  },
  "data-risk": {
    id: "data-risk",
    kind: "risk",
    label: "Data Quality",
    sublabel: "Risk",
    owner: "David Wilson",
    ownerInitials: "DW",
    status: "Mitigating",
    description: "Historical data may contain schema drift and outliers affecting reporting accuracy.",
    connections: [
      { id: "bi-reporting", relation: "threatens" },
    ],
  },
  "compliance-risk": {
    id: "compliance-risk",
    kind: "risk",
    label: "Compliance",
    sublabel: "Gap",
    owner: "Emily Davis",
    ownerInitials: "ED",
    status: "Open",
    description: "Current stack has gaps against updated regulatory requirements.",
    connections: [
      { id: "cybersec", relation: "threatens" },
      { id: "security-audit", relation: "identified in" },
    ],
  },

  // ── MILESTONES ──
  "phase2-milestone": {
    id: "phase2-milestone",
    kind: "milestone",
    label: "Phase 2",
    sublabel: "Milestone",
    owner: "John Doe",
    ownerInitials: "JD",
    status: "Planned",
    endDate: "Aug 30, 2025",
    description: "Second delivery phase of the AI Platform including gateway rollout and observability suite.",
    connections: [
      { id: "ai-platform", relation: "belongs to" },
    ],
  },
  "phase1-migration": {
    id: "phase1-migration",
    kind: "milestone",
    label: "Phase 1",
    sublabel: "Migration",
    owner: "James Carter",
    ownerInitials: "JC",
    status: "In Progress",
    endDate: "Jun 15, 2025",
    description: "First region cutover for the cloud migration program.",
    connections: [
      { id: "cloud-migration", relation: "belongs to" },
    ],
  },
  "beta-milestone": {
    id: "beta-milestone",
    kind: "milestone",
    label: "Public Beta",
    sublabel: "Launch",
    owner: "Sarah Johnson",
    ownerInitials: "SJ",
    status: "Planned",
    endDate: "Jul 20, 2025",
    description: "Public beta launch of the redesigned mobile app.",
    connections: [
      { id: "mobile-redesign", relation: "belongs to" },
    ],
  },
  "gold-milestone": {
    id: "gold-milestone",
    kind: "milestone",
    label: "Gold Release",
    sublabel: "BI",
    owner: "David Wilson",
    ownerInitials: "DW",
    status: "Planned",
    endDate: "Jul 15, 2025",
    description: "General availability of the new BI and reporting stack.",
    connections: [
      { id: "bi-reporting", relation: "belongs to" },
    ],
  },
  "audit-milestone": {
    id: "audit-milestone",
    kind: "milestone",
    label: "Audit Pass",
    sublabel: "Milestone",
    owner: "Emily Davis",
    ownerInitials: "ED",
    status: "At Risk",
    endDate: "May 25, 2025",
    description: "Successful external audit completion for compliance certification.",
    connections: [
      { id: "cybersec", relation: "belongs to" },
    ],
  },

  // ── REPORTING (top-level parents) ──
  "rep-salil": {
    id: "rep-salil",
    kind: "reporting",
    label: "Salil",
    sublabel: "Director",
    role: "Director",
    owner: "Salil",
    ownerInitials: "S",
    status: "Active",
    description: "Director overseeing platform operations, strategy, and execution.",
    connections: [
      { id: "ai-platform", relation: "oversees" },
      { id: "eng-team", relation: "houses" },
    ],
  },
  "rep-lloyd": {
    id: "rep-lloyd",
    kind: "reporting",
    label: "Lloyd",
    sublabel: "Senior Manager",
    role: "Senior Manager",
    owner: "Lloyd",
    ownerInitials: "L",
    status: "Active",
    description: "Senior Manager overseeing cloud engineering, migration programs, and security compliance.",
    connections: [
      { id: "cloud-migration", relation: "oversees" },
      { id: "cybersec", relation: "oversees" },
      { id: "devops-team", relation: "houses" },
    ],
  },
  "rep-ram": {
    id: "rep-ram",
    kind: "reporting",
    label: "Ram",
    sublabel: "Manager",
    role: "Manager",
    owner: "Ram",
    ownerInitials: "R",
    status: "Active",
    description: "Manager overseeing quality assurance, BI reporting, and analytics pipelines.",
    connections: [
      { id: "bi-reporting", relation: "oversees" },
      { id: "ds-team", relation: "houses" },
    ],
  },
  "rep-nishant": {
    id: "rep-nishant",
    kind: "reporting",
    label: "Nishant",
    sublabel: "Senior Dev",
    role: "Senior Dev",
    owner: "Nishant",
    ownerInitials: "N",
    status: "Active",
    description: "Senior Developer leading mobile UI applications, design systems, and frontend components.",
    connections: [
      { id: "mobile-redesign", relation: "oversees" },
      { id: "product-team", relation: "houses" },
    ],
  },

  // ── PEOPLE (leads & feature owners) ──
  "p-marcus-chen": {
    id: "p-marcus-chen",
    kind: "person",
    label: "Marcus Chen",
    sublabel: "CTO",
    role: "Chief Technology Officer",
    owner: "Marcus Chen",
    ownerInitials: "MC",
    status: "Active",
    description: "Head of the Technology division. Sponsor of platform and infrastructure programs.",
    connections: [
      { id: "rep-salil", relation: "oversees" },
      { id: "ai-platform", relation: "sponsors" },
      { id: "cloud-migration", relation: "sponsors" },
    ],
  },
  "p-lena-park": {
    id: "p-lena-park",
    kind: "person",
    label: "Lena Park",
    sublabel: "VP Product",
    role: "VP of Product & Design",
    owner: "Lena Park",
    ownerInitials: "LP",
    status: "Active",
    description: "Head of Product & Design. Owns product strategy and design system direction.",
    connections: [
      { id: "rep-nishant", relation: "oversees" },
      { id: "mobile-redesign", relation: "sponsors" },
    ],
  },
  "p-priya-patel": {
    id: "p-priya-patel",
    kind: "person",
    label: "Priya Patel",
    sublabel: "VP Data",
    role: "VP of Data & Analytics",
    owner: "Priya Patel",
    ownerInitials: "PP",
    status: "Active",
    description: "Head of Data & Analytics. Sponsor of BI, warehouse, and ML platform work.",
    connections: [
      { id: "rep-ram", relation: "oversees" },
      { id: "bi-reporting", relation: "sponsors" },
      { id: "feat-prompt-registry", relation: "owns" },
    ],
  },
  "p-rachel-okoye": {
    id: "p-rachel-okoye",
    kind: "person",
    label: "Rachel Okoye",
    sublabel: "CISO",
    role: "Chief Information Security Officer",
    owner: "Rachel Okoye",
    ownerInitials: "RO",
    status: "Active",
    description: "Chief Information Security Officer. Sponsor of the Cybersecurity Enhancement program.",
    connections: [
      { id: "rep-lloyd", relation: "oversees" },
      { id: "cybersec", relation: "sponsors" },
    ],
  },
  "p-john-doe": {
    id: "p-john-doe",
    kind: "person",
    label: "John Doe",
    sublabel: "Program Lead",
    role: "Principal Engineer — AI Platform",
    owner: "John Doe",
    ownerInitials: "JD",
    status: "Active",
    description: "Program lead for the AI Platform Modernization initiative.",
    connections: [
      { id: "ai-platform", relation: "leads" },
      { id: "rep-salil", relation: "reports to" },
      { id: "feat-model-eval", relation: "owns" },
    ],
  },
  "p-michael-brown": {
    id: "p-michael-brown",
    kind: "person",
    label: "Michael Brown",
    sublabel: "Program Lead",
    role: "Director of Engineering",
    owner: "Michael Brown",
    ownerInitials: "MB",
    status: "Active",
    description: "Program lead for Cloud Migration. Also heads the Engineering team.",
    connections: [
      { id: "cloud-migration", relation: "leads" },
      { id: "eng-team", relation: "manages" },
      { id: "rep-salil", relation: "reports to" },
    ],
  },
  "p-sarah-johnson": {
    id: "p-sarah-johnson",
    kind: "person",
    label: "Sarah Johnson",
    sublabel: "Program Lead",
    role: "Senior Product Manager",
    owner: "Sarah Johnson",
    ownerInitials: "SJ",
    status: "Active",
    description: "Program lead for the Mobile App Redesign. Heads the Product team.",
    connections: [
      { id: "mobile-redesign", relation: "leads" },
      { id: "product-team", relation: "manages" },
      { id: "feat-new-nav", relation: "owns" },
      { id: "rep-nishant", relation: "reports to" },
    ],
  },
  "p-david-wilson": {
    id: "p-david-wilson",
    kind: "person",
    label: "David Wilson",
    sublabel: "Program Lead",
    role: "Analytics Engineering Manager",
    owner: "David Wilson",
    ownerInitials: "DW",
    status: "Active",
    description: "Program lead for BI & Reporting Upgrade. Heads the Software team.",
    connections: [
      { id: "bi-reporting", relation: "leads" },
      { id: "eng-team", relation: "manages" },
      { id: "feat-warehouse", relation: "owns" },
      { id: "feat-exec-kpi", relation: "owns" },
      { id: "rep-ram", relation: "reports to" },
    ],
  },
  "p-emily-davis": {
    id: "p-emily-davis",
    kind: "person",
    label: "Emily Davis",
    sublabel: "Program Lead",
    role: "Principal Security Engineer",
    owner: "Emily Davis",
    ownerInitials: "ED",
    status: "Active",
    description: "Program lead for Cybersecurity Enhancement. Also heads Data Science.",
    connections: [
      { id: "cybersec", relation: "leads" },
      { id: "ds-team", relation: "manages" },
      { id: "feat-zero-trust", relation: "owns" },
      { id: "feat-vuln-program", relation: "owns" },
      { id: "rep-lloyd", relation: "reports to" },
    ],
  },
  "p-james-carter": {
    id: "p-james-carter",
    kind: "person",
    label: "James Carter",
    sublabel: "DevOps Lead",
    role: "Staff DevOps Engineer",
    owner: "James Carter",
    ownerInitials: "JC",
    status: "Active",
    description: "Heads the DevOps team. Owns platform reliability and multiple feature areas.",
    connections: [
      { id: "devops-team", relation: "manages" },
      { id: "feat-k8s-platform", relation: "owns" },
      { id: "feat-multi-region", relation: "owns" },
      { id: "feat-secrets-vault", relation: "owns" },
      { id: "rep-salil", relation: "reports to" },
    ],
  },
  "p-alex-kim": {
    id: "p-alex-kim",
    kind: "person",
    label: "Alex Kim",
    sublabel: "Feature Owner",
    role: "Staff Engineer — Platform",
    owner: "Alex Kim",
    ownerInitials: "AK",
    status: "Active",
    description: "Feature owner for the LLM Gateway. Builds core AI Platform primitives.",
    connections: [
      { id: "feat-llm-gateway", relation: "owns" },
      { id: "eng-team", relation: "member of" },
    ],
  },
  "p-ryan-park": {
    id: "p-ryan-park",
    kind: "person",
    label: "Ryan Park",
    sublabel: "Feature Owner",
    role: "Senior Site Reliability Engineer",
    owner: "Ryan Park",
    ownerInitials: "RP",
    status: "Active",
    description: "Feature owner for Observability Suite and MFA rollout.",
    connections: [
      { id: "feat-observability", relation: "owns" },
      { id: "feat-mfa", relation: "owns" },
      { id: "devops-team", relation: "member of" },
    ],
  },
  "p-rachel-chen": {
    id: "p-rachel-chen",
    kind: "person",
    label: "Rachel Chen",
    sublabel: "Design Lead",
    role: "Design Systems Lead",
    owner: "Rachel Chen",
    ownerInitials: "RC",
    status: "Active",
    description: "Owns the mobile Component Library v2 and Onboarding Flow features.",
    connections: [
      { id: "feat-component-lib", relation: "owns" },
      { id: "feat-onboarding", relation: "owns" },
      { id: "product-team", relation: "member of" },
    ],
  },
  "p-sofia-ruiz": {
    id: "p-sofia-ruiz",
    kind: "person",
    label: "Sofia Ruiz",
    sublabel: "Feature Owner",
    role: "Mobile Engineer",
    owner: "Sofia Ruiz",
    ownerInitials: "SR",
    status: "Active",
    description: "Feature owner for the Push Notifications v2 rework.",
    connections: [
      { id: "feat-push-notif", relation: "owns" },
      { id: "product-team", relation: "member of" },
    ],
  },
  "p-marcus-lee": {
    id: "p-marcus-lee",
    kind: "person",
    label: "Marcus Lee",
    sublabel: "Feature Owner",
    role: "Senior Cloud Engineer",
    owner: "Marcus Lee",
    ownerInitials: "ML",
    status: "Active",
    description: "Owns Service Mesh Integration and Legacy Decommissioning for Cloud Migration.",
    connections: [
      { id: "feat-service-mesh", relation: "owns" },
      { id: "feat-legacy-decom", relation: "owns" },
      { id: "devops-team", relation: "member of" },
    ],
  },
  "p-diego-torres": {
    id: "p-diego-torres",
    kind: "person",
    label: "Diego Torres",
    sublabel: "Feature Owner",
    role: "Analytics Engineer",
    owner: "Diego Torres",
    ownerInitials: "DT",
    status: "Active",
    description: "Feature owner for Self-Serve Dashboards in BI & Reporting.",
    connections: [
      { id: "feat-self-serve", relation: "owns" },
      { id: "ds-team", relation: "member of" },
    ],
  },
  "p-jasmine-nguyen": {
    id: "p-jasmine-nguyen",
    kind: "person",
    label: "Jasmine Nguyen",
    sublabel: "Feature Owner",
    role: "Data Modeler",
    owner: "Jasmine Nguyen",
    ownerInitials: "JN",
    status: "Active",
    description: "Feature owner for the Semantic Layer in BI & Reporting.",
    connections: [
      { id: "feat-semantic-layer", relation: "owns" },
      { id: "ds-team", relation: "member of" },
    ],
  },

  // ── FEATURES (sub-features under projects) ──
  // AI Platform features
  "feat-llm-gateway": {
    id: "feat-llm-gateway",
    kind: "feature",
    label: "LLM Gateway",
    sublabel: "Feature",
    parentId: "ai-platform",
    leadId: "p-alex-kim",
    owner: "Alex Kim",
    ownerInitials: "AK",
    status: "In Progress",
    priority: "P0",
    progress: 65,
    startDate: "Mar 15, 2025",
    endDate: "Aug 15, 2025",
    description: "Centralized gateway service for authentication, routing, rate-limiting, and cost control across model providers.",
    connections: [
      { id: "ai-platform", relation: "part of" },
      { id: "p-alex-kim", relation: "owned by" },
      { id: "eng-team", relation: "built by" },
      { id: "gateway-decision", relation: "implements" },
    ],
  },
  "feat-observability": {
    id: "feat-observability",
    kind: "feature",
    label: "Observability Suite",
    sublabel: "Feature",
    parentId: "ai-platform",
    leadId: "p-ryan-park",
    owner: "Ryan Park",
    ownerInitials: "RP",
    status: "In Progress",
    priority: "P1",
    progress: 48,
    startDate: "Apr 01, 2025",
    endDate: "Sep 30, 2025",
    description: "Traces, metrics, and structured logs for all AI Platform services with SLOs and dashboards.",
    connections: [
      { id: "ai-platform", relation: "part of" },
      { id: "p-ryan-park", relation: "owned by" },
      { id: "devops-team", relation: "built by" },
    ],
  },
  "feat-model-eval": {
    id: "feat-model-eval",
    kind: "feature",
    label: "Model Evaluation",
    sublabel: "Framework",
    parentId: "ai-platform",
    leadId: "p-john-doe",
    owner: "John Doe",
    ownerInitials: "JD",
    status: "Planned",
    priority: "P1",
    progress: 22,
    startDate: "Jun 01, 2025",
    endDate: "Oct 31, 2025",
    description: "Offline and online evaluation harness for LLM quality, latency, and cost regressions.",
    connections: [
      { id: "ai-platform", relation: "part of" },
      { id: "p-john-doe", relation: "owned by" },
      { id: "ds-team", relation: "built by" },
      { id: "perf-risk", relation: "mitigates" },
    ],
  },
  "feat-prompt-registry": {
    id: "feat-prompt-registry",
    kind: "feature",
    label: "Prompt Registry",
    sublabel: "Feature",
    parentId: "ai-platform",
    leadId: "p-priya-patel",
    owner: "Priya Patel",
    ownerInitials: "PP",
    status: "Not Started",
    priority: "P2",
    progress: 5,
    startDate: "Aug 01, 2025",
    endDate: "Dec 15, 2025",
    description: "Versioned registry for prompts with A/B testing, rollback, and audit trail.",
    connections: [
      { id: "ai-platform", relation: "part of" },
      { id: "p-priya-patel", relation: "owned by" },
      { id: "eng-team", relation: "built by" },
    ],
  },

  // Cloud Migration features
  "feat-k8s-platform": {
    id: "feat-k8s-platform",
    kind: "feature",
    label: "Kubernetes Platform",
    sublabel: "Feature",
    parentId: "cloud-migration",
    leadId: "p-james-carter",
    owner: "James Carter",
    ownerInitials: "JC",
    status: "In Progress",
    priority: "P0",
    progress: 72,
    startDate: "Feb 15, 2025",
    endDate: "Jun 30, 2025",
    description: "Internal K8s platform with paved-road tooling, autoscaling, and standardized service templates.",
    connections: [
      { id: "cloud-migration", relation: "part of" },
      { id: "p-james-carter", relation: "owned by" },
      { id: "devops-team", relation: "built by" },
    ],
  },
  "feat-multi-region": {
    id: "feat-multi-region",
    kind: "feature",
    label: "Multi-Region",
    sublabel: "Deployment",
    parentId: "cloud-migration",
    leadId: "p-james-carter",
    owner: "James Carter",
    ownerInitials: "JC",
    status: "At Risk",
    priority: "P0",
    progress: 38,
    startDate: "Apr 15, 2025",
    endDate: "Aug 20, 2025",
    description: "Active-active deployment across three regions with automated failover and traffic shaping.",
    connections: [
      { id: "cloud-migration", relation: "part of" },
      { id: "p-james-carter", relation: "owned by" },
      { id: "devops-team", relation: "built by" },
      { id: "region-decision", relation: "implements" },
      { id: "downtime-risk", relation: "mitigates" },
    ],
  },
  "feat-service-mesh": {
    id: "feat-service-mesh",
    kind: "feature",
    label: "Service Mesh",
    sublabel: "Integration",
    parentId: "cloud-migration",
    leadId: "p-marcus-lee",
    owner: "Marcus Lee",
    ownerInitials: "ML",
    status: "In Progress",
    priority: "P1",
    progress: 51,
    startDate: "Mar 01, 2025",
    endDate: "Jul 15, 2025",
    description: "Cluster-wide mTLS, retries, and traffic policies via a service mesh.",
    connections: [
      { id: "cloud-migration", relation: "part of" },
      { id: "p-marcus-lee", relation: "owned by" },
      { id: "devops-team", relation: "built by" },
    ],
  },
  "feat-legacy-decom": {
    id: "feat-legacy-decom",
    kind: "feature",
    label: "Legacy",
    sublabel: "Decommissioning",
    parentId: "cloud-migration",
    leadId: "p-marcus-lee",
    owner: "Marcus Lee",
    ownerInitials: "ML",
    status: "Planned",
    priority: "P2",
    progress: 15,
    startDate: "Jun 01, 2025",
    endDate: "Aug 15, 2025",
    description: "Systematic retirement of legacy monolith services after successful migration.",
    connections: [
      { id: "cloud-migration", relation: "part of" },
      { id: "p-marcus-lee", relation: "owned by" },
      { id: "eng-team", relation: "built by" },
    ],
  },

  // Mobile Redesign features
  "feat-new-nav": {
    id: "feat-new-nav",
    kind: "feature",
    label: "New Navigation",
    sublabel: "Feature",
    parentId: "mobile-redesign",
    leadId: "p-sarah-johnson",
    owner: "Sarah Johnson",
    ownerInitials: "SJ",
    status: "In Progress",
    priority: "P0",
    progress: 82,
    startDate: "Apr 10, 2025",
    endDate: "Jun 30, 2025",
    description: "New IA and bottom-tab navigation pattern with contextual quick actions.",
    connections: [
      { id: "mobile-redesign", relation: "part of" },
      { id: "p-sarah-johnson", relation: "owned by" },
      { id: "product-team", relation: "built by" },
    ],
  },
  "feat-component-lib": {
    id: "feat-component-lib",
    kind: "feature",
    label: "Component Library",
    sublabel: "v2",
    parentId: "mobile-redesign",
    leadId: "p-rachel-chen",
    owner: "Rachel Chen",
    ownerInitials: "RC",
    status: "On Track",
    priority: "P0",
    progress: 68,
    startDate: "Apr 10, 2025",
    endDate: "Jul 20, 2025",
    description: "Redesigned reusable UI components aligned to the new design system.",
    connections: [
      { id: "mobile-redesign", relation: "part of" },
      { id: "p-rachel-chen", relation: "owned by" },
      { id: "design-system-decision", relation: "implements" },
      { id: "product-team", relation: "built by" },
    ],
  },
  "feat-onboarding": {
    id: "feat-onboarding",
    kind: "feature",
    label: "Onboarding Flow",
    sublabel: "Feature",
    parentId: "mobile-redesign",
    leadId: "p-rachel-chen",
    owner: "Rachel Chen",
    ownerInitials: "RC",
    status: "In Progress",
    priority: "P1",
    progress: 55,
    startDate: "May 01, 2025",
    endDate: "Jul 30, 2025",
    description: "Reworked first-time user experience with personalized setup.",
    connections: [
      { id: "mobile-redesign", relation: "part of" },
      { id: "p-rachel-chen", relation: "owned by" },
      { id: "usability-risk", relation: "mitigates" },
    ],
  },
  "feat-push-notif": {
    id: "feat-push-notif",
    kind: "feature",
    label: "Push Notifications",
    sublabel: "v2",
    parentId: "mobile-redesign",
    leadId: "p-sofia-ruiz",
    owner: "Sofia Ruiz",
    ownerInitials: "SR",
    status: "Planned",
    priority: "P2",
    progress: 20,
    startDate: "Jun 15, 2025",
    endDate: "Aug 10, 2025",
    description: "Rich, actionable push notifications with per-category user preferences.",
    connections: [
      { id: "mobile-redesign", relation: "part of" },
      { id: "p-sofia-ruiz", relation: "owned by" },
    ],
  },

  // BI & Reporting features
  "feat-warehouse": {
    id: "feat-warehouse",
    kind: "feature",
    label: "Data Warehouse",
    sublabel: "Build-out",
    parentId: "bi-reporting",
    leadId: "p-david-wilson",
    owner: "David Wilson",
    ownerInitials: "DW",
    status: "On Track",
    priority: "P0",
    progress: 84,
    startDate: "Jan 15, 2025",
    endDate: "Jun 15, 2025",
    description: "Full columnar warehouse build with medallion-style bronze/silver/gold layers.",
    connections: [
      { id: "bi-reporting", relation: "part of" },
      { id: "p-david-wilson", relation: "owned by" },
      { id: "warehouse-decision", relation: "implements" },
      { id: "ds-team", relation: "built by" },
    ],
  },
  "feat-self-serve": {
    id: "feat-self-serve",
    kind: "feature",
    label: "Self-Serve",
    sublabel: "Dashboards",
    parentId: "bi-reporting",
    leadId: "p-diego-torres",
    owner: "Diego Torres",
    ownerInitials: "DT",
    status: "In Progress",
    priority: "P1",
    progress: 62,
    startDate: "Mar 01, 2025",
    endDate: "Jul 15, 2025",
    description: "Ungated self-serve dashboard builder with governed data models.",
    connections: [
      { id: "bi-reporting", relation: "part of" },
      { id: "p-diego-torres", relation: "owned by" },
      { id: "ds-team", relation: "built by" },
    ],
  },
  "feat-exec-kpi": {
    id: "feat-exec-kpi",
    kind: "feature",
    label: "Executive KPI",
    sublabel: "Reports",
    parentId: "bi-reporting",
    leadId: "p-david-wilson",
    owner: "David Wilson",
    ownerInitials: "DW",
    status: "Completed",
    priority: "P0",
    progress: 100,
    startDate: "Jan 15, 2025",
    endDate: "May 30, 2025",
    description: "Curated set of executive-facing KPI dashboards refreshed hourly.",
    connections: [
      { id: "bi-reporting", relation: "part of" },
      { id: "p-david-wilson", relation: "owned by" },
    ],
  },
  "feat-semantic-layer": {
    id: "feat-semantic-layer",
    kind: "feature",
    label: "Semantic Layer",
    sublabel: "Feature",
    parentId: "bi-reporting",
    leadId: "p-jasmine-nguyen",
    owner: "Jasmine Nguyen",
    ownerInitials: "JN",
    status: "In Progress",
    priority: "P1",
    progress: 47,
    startDate: "Feb 15, 2025",
    endDate: "Jul 01, 2025",
    description: "Unified semantic model with typed metrics and dimensions for downstream tools.",
    connections: [
      { id: "bi-reporting", relation: "part of" },
      { id: "p-jasmine-nguyen", relation: "owned by" },
      { id: "data-risk", relation: "mitigates" },
    ],
  },

  // Cybersecurity features
  "feat-zero-trust": {
    id: "feat-zero-trust",
    kind: "feature",
    label: "Zero-Trust",
    sublabel: "Rollout",
    parentId: "cybersec",
    leadId: "p-emily-davis",
    owner: "Emily Davis",
    ownerInitials: "ED",
    status: "Blocked",
    priority: "P0",
    progress: 28,
    startDate: "Feb 01, 2025",
    endDate: "May 25, 2025",
    description: "Migrate all internal services to zero-trust access with continuous verification.",
    connections: [
      { id: "cybersec", relation: "part of" },
      { id: "p-emily-davis", relation: "owned by" },
      { id: "zero-trust-decision", relation: "implements" },
      { id: "devops-team", relation: "built by" },
    ],
  },
  "feat-mfa": {
    id: "feat-mfa",
    kind: "feature",
    label: "MFA Everywhere",
    sublabel: "Feature",
    parentId: "cybersec",
    leadId: "p-ryan-park",
    owner: "Ryan Park",
    ownerInitials: "RP",
    status: "On Track",
    priority: "P0",
    progress: 76,
    startDate: "Feb 15, 2025",
    endDate: "May 10, 2025",
    description: "Enforce phishing-resistant MFA on all internal and customer-facing surfaces.",
    connections: [
      { id: "cybersec", relation: "part of" },
      { id: "p-ryan-park", relation: "owned by" },
      { id: "devops-team", relation: "built by" },
    ],
  },
  "feat-secrets-vault": {
    id: "feat-secrets-vault",
    kind: "feature",
    label: "Secrets Vault",
    sublabel: "Feature",
    parentId: "cybersec",
    leadId: "p-james-carter",
    owner: "James Carter",
    ownerInitials: "JC",
    status: "In Progress",
    priority: "P1",
    progress: 58,
    startDate: "Mar 01, 2025",
    endDate: "May 25, 2025",
    description: "Central secrets management with automated rotation and least-privilege access.",
    connections: [
      { id: "cybersec", relation: "part of" },
      { id: "p-james-carter", relation: "owned by" },
      { id: "devops-team", relation: "built by" },
    ],
  },
  "feat-vuln-program": {
    id: "feat-vuln-program",
    kind: "feature",
    label: "Vulnerability",
    sublabel: "Program",
    parentId: "cybersec",
    leadId: "p-emily-davis",
    owner: "Emily Davis",
    ownerInitials: "ED",
    status: "At Risk",
    priority: "P1",
    progress: 41,
    startDate: "Feb 01, 2025",
    endDate: "May 25, 2025",
    description: "Continuous scanning, triage SLAs, and executive reporting for vulnerabilities.",
    connections: [
      { id: "cybersec", relation: "part of" },
      { id: "p-emily-davis", relation: "owned by" },
      { id: "compliance-risk", relation: "mitigates" },
    ],
  },
};

// ─────────────────────────────────────────────────────────────
// Left panel data (references entity ids)
// ─────────────────────────────────────────────────────────────
const projectIds = ["ai-platform", "cloud-migration", "mobile-redesign", "bi-reporting", "cybersec"];
const teamIds = ["eng-team", "ds-team", "devops-team", "product-team"];
const reportingIds = ["rep-salil", "rep-lloyd", "rep-ram", "rep-nishant"];
const personIds = [
  "p-marcus-chen", "p-lena-park", "p-priya-patel", "p-rachel-okoye",
  "p-john-doe", "p-michael-brown", "p-sarah-johnson", "p-david-wilson", "p-emily-davis",
  "p-james-carter", "p-alex-kim", "p-ryan-park", "p-rachel-chen", "p-sofia-ruiz",
  "p-marcus-lee", "p-diego-torres", "p-jasmine-nguyen",
];
const featureIds = [
  "feat-llm-gateway", "feat-observability", "feat-model-eval", "feat-prompt-registry",
  "feat-k8s-platform", "feat-multi-region", "feat-service-mesh", "feat-legacy-decom",
  "feat-new-nav", "feat-component-lib", "feat-onboarding", "feat-push-notif",
  "feat-warehouse", "feat-self-serve", "feat-exec-kpi", "feat-semantic-layer",
  "feat-zero-trust", "feat-mfa", "feat-secrets-vault", "feat-vuln-program",
];

const moreEntities: { label: string; count: number; kind: EntityKind; ids: string[] }[] = [
  { label: "Features", count: featureIds.length, kind: "feature", ids: featureIds },
  { label: "People", count: personIds.length, kind: "person", ids: personIds },
  { label: "Reporting", count: reportingIds.length, kind: "reporting", ids: reportingIds },
  { label: "Documents", count: 156, kind: "document", ids: ["prd-v23", "arch-diagram", "migration-doc", "design-spec", "reporting-spec", "security-audit"] },
  { label: "Decisions", count: 89, kind: "decision", ids: ["gateway-decision", "vendor-decision", "region-decision", "design-system-decision", "warehouse-decision", "zero-trust-decision"] },
  { label: "Risks", count: 34, kind: "risk", ids: ["perf-risk", "downtime-risk", "usability-risk", "data-risk", "compliance-risk"] },
  { label: "Milestones", count: 72, kind: "milestone", ids: ["phase2-milestone", "phase1-migration", "beta-milestone", "gold-milestone", "audit-milestone"] },
];

// ─────────────────────────────────────────────────────────────
// Graph layout helpers
// ─────────────────────────────────────────────────────────────
type GraphNode = { id: string; x: number; y: number; r: number };

const CENTER_X = 400;
const CENTER_Y = 320;
const CENTER_R = 52;
const NEIGHBOR_R = 32;
const INNER_RADIUS = 170;
const OUTER_RADIUS = 275;

// Which kinds sit on the "inner" (hierarchy) ring vs. the outer (context) ring
const INNER_KINDS: EntityKind[] = ["feature", "person", "reporting"];

function computeLayout(rootId: string): { nodes: GraphNode[]; edges: { from: string; to: string; label: string }[] } {
  const root = entities[rootId];
  if (!root) return { nodes: [], edges: [] };

  const nodes: GraphNode[] = [{ id: rootId, x: CENTER_X, y: CENTER_Y, r: CENTER_R }];
  const edges: { from: string; to: string; label: string }[] = [];

  const activeKinds = Object.keys(entityStyles) as EntityKind[];

  // Partition connections into inner (hierarchy) and outer (context) rings
  const inner = root.connections.filter((c) => entities[c.id] && INNER_KINDS.includes(entities[c.id].kind) && activeKinds.includes(entities[c.id].kind));
  const outer = root.connections.filter((c) => entities[c.id] && !INNER_KINDS.includes(entities[c.id].kind) && activeKinds.includes(entities[c.id].kind));

  const layoutRing = (list: { id: string; relation: string }[], radius: number, startAngle: number) => {
    const count = list.length;
    if (count === 0) return;
    list.forEach((conn, i) => {
      // Distribute around a full circle when only one ring is present, else half-circle
      const arc = 2 * Math.PI;
      const angle = startAngle + (i * arc) / count;
      // Slight organic variation
      const r = i % 2 === 0 ? radius : radius * 0.92;
      const x = CENTER_X + Math.cos(angle) * r;
      const y = CENTER_Y + Math.sin(angle) * r;
      // Smaller nodes when we have many
      const nodeR = count > 6 ? NEIGHBOR_R - 4 : NEIGHBOR_R;
      nodes.push({ id: conn.id, x, y, r: nodeR });
      edges.push({ from: rootId, to: conn.id, label: conn.relation });
    });
  };

  // Inner ring rotated slightly so it doesn't overlap outer nodes
  layoutRing(inner, INNER_RADIUS, -Math.PI / 2);
  layoutRing(outer, OUTER_RADIUS, -Math.PI / 2 + Math.PI / (outer.length || 1));

  return { nodes, edges };
}

const avatarMap: Record<string, string> = {
  "John Doe": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  "Michael Brown": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80",
  "Emily Davis": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  "David Wilson": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  "Sarah Johnson": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  "James Carter": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80",
  "Emma Lee": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  "Robert Smith": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  "Salil": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80",
  "Lloyd": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  "Ram": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  "Nishant": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
};

// ─────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────
function KnowledgeGraphPage() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    setTheme(isLight ? "light" : "dark");

    const observer = new MutationObserver(() => {
      const isLight = document.documentElement.classList.contains("light");
      setTheme(isLight ? "light" : "dark");
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const [rootId, setRootId] = useState<string>("ai-platform");
  const [selectedId, setSelectedId] = useState<string>("ai-platform");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    projects: true,
    features: true,
    people: false,
    reporting: false,
    teams: false,
    more: false,
  });
  const [activeTab, setActiveTab] = useState<"Entities" | "Views">("Entities");
  const [detailTab, setDetailTab] = useState<"Overview" | "Related">("Overview");
  const [showLabels, setShowLabels] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [showDetails, setShowDetails] = useState(true);
  const [activeLegend, setActiveLegend] = useState<EntityKind | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const toggleSection = (key: string) => setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

  const { nodes, edges } = useMemo(() => computeLayout(rootId), [rootId]);

  const visibleNodes = useMemo(() => {
    if (!activeLegend) return nodes;
    return nodes.filter((n) => n.id === rootId || entities[n.id]?.kind === activeLegend);
  }, [nodes, activeLegend, rootId]);

  const visibleNodeIds = useMemo(() => new Set(visibleNodes.map((n) => n.id)), [visibleNodes]);
  const visibleEdges = useMemo(
    () => edges.filter((e) => visibleNodeIds.has(e.from) && visibleNodeIds.has(e.to)),
    [edges, visibleNodeIds]
  );

  const nodeMap = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);

  const selectEntity = (id: string) => {
    if (!entities[id]) return;
    setSelectedId(id);
    setShowDetails(true);
    setDetailTab("Overview");
  };

  const focusOnProject = (id: string) => {
    setRootId(id);
    selectEntity(id);
  };

  const handleNodeClick = (id: string) => {
    const ent = entities[id];
    if (!ent) return;
    if (ent.kind === "project" && id !== rootId) {
      focusOnProject(id);
    } else {
      selectEntity(id);
    }
  };

  const filteredProjectIds = projectIds.filter((id) =>
    entities[id].label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (entities[id].sublabel ?? "").toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredTeamIds = teamIds.filter((id) =>
    entities[id].label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selected = entities[selectedId];

  return (
    <WorkspacePage
      activeLabel="Knowledge Graph"
      title="Knowledge Graph"
      subtitle="Explore relationships between projects, teams, documents, decisions, and more."
      actions={
        <>
          <button className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition cursor-pointer">
            <Filter className="h-3.5 w-3.5 text-muted-foreground" />
            Filters
          </button>
          <button className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition cursor-pointer">
            <LayoutGrid className="h-3.5 w-3.5 text-muted-foreground" />
            Layout
          </button>
          <button className="flex items-center gap-1.5 rounded-lg bg-primary text-black px-3.5 py-2 text-xs font-bold hover:bg-primary/95 transition cursor-pointer shadow-[0_0_12px_rgba(255,197,36,0.25)]">
            <Plus className="h-4 w-4" strokeWidth={2.5} />
            Add Entity
          </button>
        </>
      }
    >
      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <KGStatCard label="Projects" value="24" trend="8% vs last month" Icon={FolderKanban} tone="info" />
        <KGStatCard label="Features" value={String(featureIds.length)} trend="6 new this quarter" Icon={Sparkles} tone="amber" />
        <KGStatCard label="People" value={String(personIds.length)} trend="3 new leads" Icon={UserIcon} tone="teal" />
        <KGStatCard label="Reporting" value={String(reportingIds.length)} trend="stable" Icon={Building2} tone="purple" />
        <KGStatCard label="Teams" value="18" trend="5% vs last month" Icon={Users} tone="emerald" />
        <KGStatCard label="Relationships" value="2,856" trend="18% vs last month" Icon={GitBranch} tone="rose" />
      </div>

      {/* Main 3-column layout */}
      <div className={`grid gap-4 ${showDetails ? "lg:grid-cols-[280px_1fr_320px]" : "lg:grid-cols-[280px_1fr]"}`}>
        {/* LEFT: Entities panel */}
        <section className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card flex flex-col overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-white/5">
            {(["Entities", "Views"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-4 py-3 text-xs font-semibold transition cursor-pointer border-b-2 ${activeTab === tab ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="p-3 border-b border-white/5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground/60" />
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search entities..."
                className="h-8 w-full rounded-lg border border-border bg-white/3 pl-8 pr-9 text-xs outline-none placeholder:text-muted-foreground/50 focus:border-primary/50 focus:bg-white/5 transition"
              />
              <button className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-white/5 text-muted-foreground hover:text-foreground cursor-pointer">
                <SlidersHorizontal className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Sections */}
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            {/* Projects (with nested sub-features) */}
            <EntitySection
              title="Projects"
              count={24}
              Icon={FolderKanban}
              iconColor="text-info"
              expanded={expanded.projects}
              onToggle={() => toggleSection("projects")}
              viewAllLabel="View all projects"
            >
              {filteredProjectIds.map((id) => {
                const isOpen = rootId === id;
                const children = Object.values(entities).filter((e) => e.parentId === id && e.kind === "feature");
                return (
                  <div key={id}>
                    <SidebarItem
                      entity={entities[id]}
                      active={isOpen}
                      onClick={() => focusOnProject(id)}
                    />
                    {isOpen && children.length > 0 && (
                      <ul className="border-l-2 border-primary/20 ml-6 mb-1">
                        {children.map((c) => {
                          const cs = entityStyles[c.kind];
                          const CIcon = cs.Icon;
                          const isSel = selectedId === c.id;
                          return (
                            <li key={c.id}>
                              <button
                                onClick={() => selectEntity(c.id)}
                                className={`w-full flex items-center gap-1.5 px-2 py-1 text-[11px] transition cursor-pointer ${isSel ? "text-primary font-semibold" : "text-foreground/70 hover:text-foreground hover:bg-white/3"
                                  }`}
                              >
                                <CIcon className={`h-3 w-3 ${isSel ? "text-primary" : cs.text}`} />
                                <span className="truncate flex-1 text-left">{c.label}{c.sublabel ? ` ${c.sublabel}` : ""}</span>
                                {c.priority && (
                                  <span className={`text-[9px] font-bold px-1 rounded ${c.priority === "P0" ? "text-rose-400" :
                                      c.priority === "P1" ? "text-amber-400" :
                                        "text-info"
                                    }`}>{c.priority}</span>
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </EntitySection>



            {/* People */}
            <EntitySection
              title="People"
              count={personIds.length}
              Icon={UserIcon}
              iconColor="text-cyan-400"
              expanded={!!expanded.people}
              onToggle={() => toggleSection("people")}
              viewAllLabel="View all people"
            >
              {personIds
                .filter((id) =>
                  entities[id].label.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .slice(0, 8)
                .map((id) => (
                  <SidebarItem
                    key={id}
                    entity={entities[id]}
                    active={selectedId === id}
                    onClick={() => selectEntity(id)}
                  />
                ))}
            </EntitySection>

            {/* Reporting */}
            <EntitySection
              title="Reporting"
              count={reportingIds.length}
              Icon={Building2}
              iconColor="text-indigo-400"
              expanded={!!expanded.reporting}
              onToggle={() => toggleSection("reporting")}
              viewAllLabel="View all reporting lines"
            >
              {reportingIds.map((id) => (
                <SidebarItem
                  key={id}
                  entity={entities[id]}
                  active={selectedId === id}
                  onClick={() => selectEntity(id)}
                />
              ))}
            </EntitySection>

            {/* Teams */}
            <EntitySection
              title="Teams"
              count={18}
              Icon={TeamsIcon}
              iconColor="text-emerald-500"
              expanded={expanded.teams}
              onToggle={() => toggleSection("teams")}
              viewAllLabel="View all teams"
            >
              {filteredTeamIds.map((id) => (
                <SidebarItem
                  key={id}
                  entity={entities[id]}
                  active={selectedId === id}
                  onClick={() => selectEntity(id)}
                />
              ))}
            </EntitySection>

            {/* More entities */}
            <div className="border-t border-white/5">
              <button
                onClick={() => toggleSection("more")}
                className="w-full flex items-center justify-between px-4 py-3 text-sm font-bold text-foreground hover:bg-white/2 transition cursor-pointer"
              >
                <span>More Entities</span>
                {expanded.more ? (
                  <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                )}
              </button>
              {expanded.more && (
                <ul className="pb-2">
                  {moreEntities.map((e) => {
                    const style = entityStyles[e.kind];
                    const IconComp = style.Icon;
                    return (
                      <li key={e.label}>
                        <button
                          onClick={() => {
                            // Select first entity of this kind to preview
                            const firstId = e.ids[0];
                            if (firstId) selectEntity(firstId);
                          }}
                          className="w-full flex items-center gap-2.5 px-4 py-1.75 text-xs hover:bg-white/3 transition cursor-pointer"
                        >
                          <IconComp className={`h-3.5 w-3.5 ${style.text}`} />
                          <span className="flex-1 text-left text-foreground">{e.label}</span>
                          <span className="text-[10px] text-muted-foreground font-semibold">({e.count})</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </section>

        {/* CENTER: Graph canvas */}
        <section className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card flex flex-col overflow-hidden min-h-[600px]">
          {/* Toolbar */}
          <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-white/5">
            <div className="flex items-center gap-2 min-w-0">
              <h3 className="text-sm font-bold text-foreground truncate">Knowledge Graph</h3>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              {/* Legend */}
              <div className="flex items-center gap-3 text-[10px] font-semibold">
                {(Object.keys(entityStyles) as EntityKind[]).map((k) => {
                  const s = entityStyles[k];
                  const active = activeLegend === k;
                  const dimmed = activeLegend !== null && activeLegend !== k;
                  return (
                    <button
                      key={k}
                      onClick={() => setActiveLegend(active ? null : k)}
                      className={`flex items-center gap-1.5 transition cursor-pointer ${dimmed ? "opacity-40" : ""} ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                        }`}
                    >
                      <span className={`h-2 w-2 rounded-full ${s.dot}`} />
                      {s.label}
                    </button>
                  );
                })}
              </div>
              {/* Zoom controls */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setZoom(1)}
                  className="flex items-center gap-1 rounded-md border border-border bg-card px-2 py-1 text-[10px] font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary transition cursor-pointer"
                >
                  <Maximize2 className="h-3 w-3" />
                  Fit
                </button>
                <button
                  onClick={() => setZoom((z) => Math.min(2, z + 0.1))}
                  className="rounded-md border border-border bg-card p-1 text-muted-foreground hover:text-foreground hover:bg-secondary transition cursor-pointer"
                >
                  <Plus className="h-3 w-3" />
                </button>
                <button
                  onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}
                  className="rounded-md border border-border bg-card p-1 text-muted-foreground hover:text-foreground hover:bg-secondary transition cursor-pointer"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <button className="rounded-md border border-border bg-card p-1 text-muted-foreground hover:text-foreground hover:bg-secondary transition cursor-pointer">
                  <Move className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Graph SVG */}
          <div className="relative flex-1 bg-gradient-to-br from-white/[0.02] to-transparent overflow-hidden">
            <svg
              viewBox="0 0 800 640"
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-full"
              style={{ transform: `scale(${zoom})`, transformOrigin: "center center", transition: "transform 200ms ease" }}
            >
              <defs>
                <filter id="node-glow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke={theme === "light" ? "rgba(0,0,0,0.04)" : "rgba(255,255,255,0.04)"} strokeWidth="1" />
                </pattern>
                <marker
                  id="arrow"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill={theme === "light" ? "rgba(0,0,0,0.3)" : "rgba(255,255,255,0.35)"} />
                </marker>
              </defs>

              {/* Grid Background */}
              <rect width="100%" height="100%" fill="url(#grid)" />

              {/* Edges */}
              {visibleEdges.map((e, i) => {
                const from = nodeMap[e.from];
                const to = nodeMap[e.to];
                if (!from || !to) return null;
                const midX = (from.x + to.x) / 2;
                const midY = (from.y + to.y) / 2;
                const dx = to.x - from.x;
                const dy = to.y - from.y;
                const dist = Math.sqrt(dx * dx + dy * dy) || 1;
                const ux = dx / dist;
                const uy = dy / dist;
                const x1 = from.x + ux * from.r;
                const y1 = from.y + uy * from.r;
                const x2 = to.x - ux * to.r;
                const y2 = to.y - uy * to.r;
                const isSelectedEdge = e.to === selectedId || e.from === selectedId;
                return (
                  <g key={i} className="transition-opacity">
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={isSelectedEdge ? "rgba(255,197,36,0.75)" : (theme === "light" ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.15)")}
                      strokeWidth={isSelectedEdge ? 2 : 1.5}
                      markerEnd="url(#arrow)"
                    />
                    {showLabels && (
                      <g>
                        <rect
                          x={midX - e.label.length * 3 - 6}
                          y={midY - 8}
                          width={e.label.length * 6 + 12}
                          height={16}
                          rx={8}
                          fill={theme === "light" ? "rgba(240,240,245,0.95)" : "rgba(20,20,25,0.85)"}
                          stroke={isSelectedEdge ? "rgba(255,197,36,0.55)" : (theme === "light" ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.08)")}
                        />
                        <text
                          x={midX}
                          y={midY + 3}
                          textAnchor="middle"
                          fill={isSelectedEdge ? (theme === "light" ? "rgba(180,120,0,1)" : "rgba(255,197,36,0.95)") : (theme === "light" ? "rgba(0,0,0,0.65)" : "rgba(255,255,255,0.7)")}
                          fontSize="9"
                          fontWeight="600"
                          style={{ letterSpacing: "0.02em" }}
                        >
                          {e.label}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {visibleNodes.map((n) => {
                const ent = entities[n.id];
                if (!ent) return null;
                const s = entityStyles[ent.kind];
                const IconComp = s.Icon;
                const isCenter = n.id === rootId;
                const isSelected = n.id === selectedId;
                return (
                  <g
                    key={n.id}
                    style={{ cursor: "pointer" }}
                    onClick={() => handleNodeClick(n.id)}
                    className="focus:outline-none"
                  >
                    {/* Selection ring */}
                    {isSelected && (
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r={n.r + 8}
                        fill="none"
                        stroke="oklch(0.85 0.16 90)"
                        strokeWidth={2}
                        strokeDasharray="5 3"
                        opacity={0.85}
                      >
                        <animateTransform
                          attributeName="transform"
                          attributeType="XML"
                          type="rotate"
                          from={`0 ${n.x} ${n.y}`}
                          to={`360 ${n.x} ${n.y}`}
                          dur="12s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}
                    {/* Node body */}
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={n.r}
                      fill={`color-mix(in oklch, ${s.hex} 25%, transparent)`}
                      stroke={s.hex}
                      strokeWidth={isCenter ? 2.5 : 2}
                      filter="url(#node-glow)"
                    />
                    {/* Icon */}
                    <foreignObject x={n.x - 14} y={n.y - n.r + 8} width={28} height={28}>
                      <div
                        className="h-7 w-7 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `color-mix(in oklch, ${s.hex} 30%, transparent)` }}
                      >
                        <IconComp className="h-3.5 w-3.5" style={{ color: s.hex }} />
                      </div>
                    </foreignObject>
                    {/* Label */}
                    <text
                      x={n.x}
                      y={n.y + 8}
                      textAnchor="middle"
                      fill={theme === "light" ? "#18181b" : "white"}
                      fontSize={isCenter ? "10" : "9"}
                      fontWeight="700"
                      style={{ pointerEvents: "none" }}
                    >
                      {ent.label}
                    </text>
                    {ent.sublabel && (
                      <text
                        x={n.x}
                        y={n.y + 20}
                        textAnchor="middle"
                        fill={theme === "light" ? "rgba(0,0,0,0.55)" : "rgba(255,255,255,0.65)"}
                        fontSize="8"
                        fontWeight="600"
                        style={{ pointerEvents: "none" }}
                      >
                        {ent.sublabel}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Minimap */}
            <div className="absolute bottom-3 left-3 h-24 w-40 rounded-lg border border-black/10 dark:border-white/10 bg-white/70 dark:bg-black/50 backdrop-blur overflow-hidden">
              <svg viewBox="0 0 800 640" className="w-full h-full">
                {edges.map((e, i) => {
                  const from = nodeMap[e.from];
                  const to = nodeMap[e.to];
                  if (!from || !to) return null;
                  return (
                    <line key={i} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={theme === "light" ? "rgba(0,0,0,0.15)" : "rgba(255,255,255,0.2)"} strokeWidth={2} />
                  );
                })}
                {nodes.map((n) => {
                  const ent = entities[n.id];
                  if (!ent) return null;
                  return <circle key={n.id} cx={n.x} cy={n.y} r={16} fill={entityStyles[ent.kind].hex} opacity={0.7} />;
                })}
              </svg>
              <div className="absolute inset-3 border-2 border-primary/70 rounded pointer-events-none" />
            </div>

            {/* Show labels toggle */}
            <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-lg border border-black/10 dark:border-white/10 bg-white/70 dark:bg-black/50 backdrop-blur px-3 py-1.5 text-xs">
              <span className="text-muted-foreground font-semibold">Show labels</span>
              <button
                onClick={() => setShowLabels((v) => !v)}
                className={`relative h-4 w-7 rounded-full transition cursor-pointer ${showLabels ? "bg-primary" : "bg-black/10 dark:bg-white/10"}`}
              >
                <span className={`absolute top-0.5 h-3 w-3 rounded-full transition ${showLabels ? "left-3.5 bg-black dark:bg-white" : "left-0.5 bg-muted-foreground"}`} />
              </button>
            </div>
          </div>
        </section>

        {/* RIGHT: Details panel */}
        {showDetails && selected && (
          <section className="rounded-2xl border border-white/5 bg-card shadow-sm glass-card flex flex-col overflow-hidden">
            {/* Header */}
            <div className="p-4 border-b border-white/5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold text-foreground leading-tight truncate">
                    {selected.label} {selected.sublabel && <span className="text-muted-foreground/80 font-medium">{selected.sublabel}</span>}
                  </h3>
                </div>
                <button
                  onClick={() => setShowDetails(false)}
                  className="p-1 rounded hover:bg-white/5 text-muted-foreground hover:text-foreground cursor-pointer shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-2 flex items-center gap-2 flex-wrap">
                {(() => {
                  const s = entityStyles[selected.kind];
                  const IconComp = s.Icon;
                  return (
                    <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${s.bg} ${s.text} border ${s.ring}/25`}>
                      <IconComp className="h-3 w-3" />
                      {s.label}
                    </span>
                  );
                })()}
                {selected.kind === "project" && rootId === selected.id && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/30">
                    <Target className="h-3 w-3" />
                    Focused
                  </span>
                )}
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-white/5">
              {(["Overview", "Related"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setDetailTab(t)}
                  className={`flex-1 px-4 py-2.5 text-xs font-semibold transition cursor-pointer border-b-2 ${detailTab === t ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                >
                  {t} {t === "Related" && <span className="text-muted-foreground">({selected.connections.length})</span>}
                </button>
              ))}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-4">
              {detailTab === "Overview" ? (
                <>
                  {/* Hierarchy breadcrumb: Reporting › Project › Feature */}
                  {(() => {
                    const chain: Entity[] = [];
                    let cur: Entity | undefined = selected;
                    const seen = new Set<string>();
                    while (cur && cur.parentId && !seen.has(cur.id)) {
                      seen.add(cur.id);
                      const parent = entities[cur.parentId];
                      if (!parent) break;
                      chain.unshift(parent);
                      cur = parent;
                    }
                    if (chain.length === 0) return null;
                    return (
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5 flex items-center gap-1">
                          <ArrowUp className="h-3 w-3" /> Reports Up To
                        </h4>
                        <div className="flex items-center gap-1 flex-wrap">
                          {chain.map((c, i) => {
                            const cs = entityStyles[c.kind];
                            const CIcon = cs.Icon;
                            return (
                              <span key={c.id} className="flex items-center gap-1">
                                <button
                                  onClick={() => handleNodeClick(c.id)}
                                  className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[10px] font-semibold ${cs.bg} ${cs.text} ${cs.ring}/30 hover:bg-white/5 transition cursor-pointer`}
                                >
                                  <CIcon className="h-3 w-3" />
                                  <span>{c.label}</span>
                                  {c.sublabel && (
                                    <span className="text-[9px] opacity-75 font-normal ml-1">
                                      · {c.sublabel}
                                    </span>
                                  )}
                                </button>
                                {i < chain.length - 1 && <ChevronRight className="h-3 w-3 text-muted-foreground" />}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()}

                  <div className="space-y-2.5">
                    {/* Lead / responsible person */}
                    {selected.leadId && entities[selected.leadId] && (
                      <DetailRow label="Lead">
                        <button
                          onClick={() => handleNodeClick(selected.leadId!)}
                          className="flex items-center gap-1.5 rounded-md hover:bg-white/5 px-1 py-0.5 -mx-1 transition cursor-pointer"
                        >
                          {avatarMap[entities[selected.leadId].label] ? (
                            <img
                              src={avatarMap[entities[selected.leadId].label]}
                              alt={entities[selected.leadId].label}
                              className="h-5 w-5 rounded-full object-cover shadow-sm border border-white/10 shrink-0"
                            />
                          ) : (
                            <div className="h-5 w-5 rounded-full bg-gradient-to-br from-cyan-400 to-info flex items-center justify-center text-[9px] font-bold text-black shrink-0">
                              {entities[selected.leadId].ownerInitials}
                            </div>
                          )}
                          <span className="text-xs font-semibold text-foreground">
                            {entities[selected.leadId].label}
                          </span>
                          {entities[selected.leadId].role && (
                            <span className="text-[10px] text-muted-foreground truncate max-w-[110px]">
                              · {entities[selected.leadId].role}
                            </span>
                          )}
                        </button>
                      </DetailRow>
                    )}

                    {selected.owner && (
                      <DetailRow label={selected.kind === "person" ? "Name" : "Owner"}>
                        <div className="flex items-center gap-1.5">
                          {avatarMap[selected.owner] ? (
                            <img
                              src={avatarMap[selected.owner]}
                              alt={selected.owner}
                              className="h-5 w-5 rounded-full object-cover shadow-sm border border-white/10 shrink-0"
                            />
                          ) : (
                            <div className="h-5 w-5 rounded-full bg-gradient-to-br from-primary to-amber-500 flex items-center justify-center text-[9px] font-bold text-black shrink-0">
                              {selected.ownerInitials ?? selected.owner.split(" ").map((s) => s[0]).join("").slice(0, 2)}
                            </div>
                          )}
                          <span className="text-xs font-semibold text-foreground">{selected.owner}</span>
                        </div>
                      </DetailRow>
                    )}
                    {selected.role && (
                      <DetailRow label="Role">
                        <span className="text-xs font-medium text-foreground text-right">{selected.role}</span>
                      </DetailRow>
                    )}
                    {selected.priority && (
                      <DetailRow label="Priority">
                        <span className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${selected.priority === "P0" ? "bg-rose-500/15 text-rose-500 border-rose-500/30" :
                            selected.priority === "P1" ? "bg-amber-500/15 text-amber-500 border-amber-500/30" :
                              selected.priority === "P2" ? "bg-info/15 text-info border-info/30" :
                                "bg-white/8 text-muted-foreground border-white/10"
                          }`}>
                          {selected.priority}
                        </span>
                      </DetailRow>
                    )}
                    <DetailRow label="Status">
                      {(() => {
                        const sc = statusColors[selected.status];
                        return (
                          <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${sc.bg} ${sc.text} ${sc.ring}`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${sc.dot}`} />
                            {selected.status}
                          </span>
                        );
                      })()}
                    </DetailRow>
                    {typeof selected.progress === "number" && (
                      <DetailRow label="Progress">
                        <div className="flex items-center gap-2 min-w-[130px]">
                          <div className="h-1.5 flex-1 rounded-full bg-white/8 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-primary to-amber-400"
                              style={{ width: `${selected.progress}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-bold text-foreground">{selected.progress}%</span>
                        </div>
                      </DetailRow>
                    )}
                    {selected.startDate && (
                      <DetailRow label="Start Date">
                        <span className="text-xs font-medium text-foreground">{selected.startDate}</span>
                      </DetailRow>
                    )}
                    {selected.endDate && (
                      <DetailRow label="End Date">
                        <span className="text-xs font-medium text-foreground">{selected.endDate}</span>
                      </DetailRow>
                    )}
                  </div>

                  {/* Description */}
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">Description</h4>
                    <p className="text-xs text-foreground/85 leading-relaxed">{selected.description}</p>
                  </div>

                  {/* Sub-features (children whose parentId === this entity) */}
                  {(() => {
                    const children = Object.values(entities).filter((e) => e.parentId === selected.id);
                    if (children.length === 0) return null;
                    return (
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1">
                          <Sparkles className="h-3 w-3 text-primary" /> Sub-features ({children.length})
                        </h4>
                        <ul className="space-y-1.5">
                          {children.map((c) => {
                            const cs = entityStyles[c.kind];
                            const CIcon = cs.Icon;
                            const sc = statusColors[c.status];
                            const lead = c.leadId ? entities[c.leadId] : undefined;
                            return (
                              <li key={c.id}>
                                <button
                                  onClick={() => handleNodeClick(c.id)}
                                  className="w-full flex items-center gap-2.5 rounded-lg border border-white/5 bg-white/2 px-2.5 py-2 hover:bg-white/5 hover:border-white/10 transition cursor-pointer text-left"
                                >
                                  <span className={`flex h-6 w-6 items-center justify-center rounded-md ${cs.bg} border ${cs.ring}/30 shrink-0`}>
                                    <CIcon className={`h-3 w-3 ${cs.text}`} />
                                  </span>
                                  <div className="min-w-0 flex-1">
                                    <div className="text-xs font-semibold text-foreground truncate flex items-center gap-1.5">
                                      {c.label}{c.sublabel ? <span className="text-muted-foreground/80 font-normal">{c.sublabel}</span> : null}
                                      {c.priority && (
                                        <span className={`text-[9px] font-bold px-1 py-0 rounded ${c.priority === "P0" ? "bg-rose-500/15 text-rose-500" :
                                            c.priority === "P1" ? "bg-amber-500/15 text-amber-500" :
                                              "bg-info/15 text-info"
                                          }`}>{c.priority}</span>
                                      )}
                                    </div>
                                    <div className="text-[10px] text-muted-foreground flex items-center gap-1.5 mt-0.5">
                                      <span className={`inline-flex items-center gap-0.5 rounded px-1 py-0 ${sc.bg} ${sc.text}`}>
                                        <span className={`h-1 w-1 rounded-full ${sc.dot}`} />
                                        {c.status}
                                      </span>
                                      {lead && (
                                        <span className="flex items-center gap-0.5">
                                          · <Crown className="h-2.5 w-2.5 text-cyan-400" /> {lead.label}
                                        </span>
                                      )}
                                    </div>
                                    {typeof c.progress === "number" && (
                                      <div className="mt-1 h-1 rounded-full bg-white/8 overflow-hidden">
                                        <div
                                          className="h-full rounded-full bg-gradient-to-r from-primary to-amber-400"
                                          style={{ width: `${c.progress}%` }}
                                        />
                                      </div>
                                    )}
                                  </div>
                                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  })()}

                  {/* Connected entities grouped by kind */}
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
                      Connected Entities
                    </h4>
                    <ul className="space-y-1.5">
                      {(() => {
                        const groups: Record<EntityKind, number> = { project: 0, team: 0, document: 0, decision: 0, risk: 0, milestone: 0 };
                        selected.connections.forEach((c) => {
                          const t = entities[c.id];
                          if (t) groups[t.kind]++;
                        });
                        return (Object.keys(groups) as EntityKind[])
                          .filter((k) => groups[k] > 0)
                          .map((k) => {
                            const s = entityStyles[k];
                            const IconComp = s.Icon;
                            return (
                              <li key={k}>
                                <button
                                  onClick={() => setDetailTab("Related")}
                                  className="w-full flex items-center gap-2.5 rounded-lg border border-white/5 bg-white/2 px-3 py-2 hover:bg-white/5 hover:border-white/10 transition cursor-pointer"
                                >
                                  <span className={`flex h-6 w-6 items-center justify-center rounded-md ${s.bg} border ${s.ring}/30`}>
                                    <IconComp className={`h-3 w-3 ${s.text}`} />
                                  </span>
                                  <span className="flex-1 text-left text-xs font-medium text-foreground">
                                    {groups[k]} {s.label}{groups[k] > 1 ? "s" : ""}
                                  </span>
                                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                                </button>
                              </li>
                            );
                          });
                      })()}
                    </ul>
                  </div>

                  {selected.kind !== "project" || selected.id !== rootId ? (
                    selected.kind === "project" ? (
                      <button
                        onClick={() => focusOnProject(selected.id)}
                        className="w-full flex items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 text-primary text-xs font-bold px-4 py-2.5 hover:bg-primary/15 transition cursor-pointer"
                      >
                        <Target className="h-3.5 w-3.5" />
                        Focus graph on this project
                      </button>
                    ) : (
                      <button className="w-full flex items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 text-primary text-xs font-bold px-4 py-2.5 hover:bg-primary/15 transition cursor-pointer">
                        View Full Details
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    )
                  ) : (
                    <button className="w-full flex items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 text-primary text-xs font-bold px-4 py-2.5 hover:bg-primary/15 transition cursor-pointer">
                      View Full Details
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </>
              ) : (
                <div className="space-y-2">
                  {selected.connections.length === 0 && (
                    <p className="text-xs text-muted-foreground italic">No connections.</p>
                  )}
                  {selected.connections.map((c) => {
                    const t = entities[c.id];
                    if (!t) return null;
                    const s = entityStyles[t.kind];
                    const IconComp = s.Icon;
                    return (
                      <button
                        key={c.id}
                        onClick={() => handleNodeClick(c.id)}
                        className={`w-full flex items-center gap-2.5 rounded-lg border px-3 py-2 transition cursor-pointer text-left ${selectedId === c.id
                            ? "border-primary/40 bg-primary/5"
                            : "border-white/5 bg-white/2 hover:bg-white/5 hover:border-white/10"
                          }`}
                      >
                        <span className={`flex h-7 w-7 items-center justify-center rounded-md ${s.bg} border ${s.ring}/30`}>
                          <IconComp className={`h-3.5 w-3.5 ${s.text}`} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold text-foreground truncate">{t.label} {t.sublabel && <span className="text-muted-foreground/80 font-normal">{t.sublabel}</span>}</div>
                          <div className="text-[10px] text-muted-foreground">{s.label} · {c.relation}</div>
                        </div>
                        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </WorkspacePage>
  );
}

// ─────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────
function KGStatCard({
  label,
  value,
  trend,
  Icon,
  tone,
}: {
  label: string;
  value: string;
  trend: string;
  Icon: LucideIcon;
  tone: "info" | "emerald" | "purple" | "amber" | "teal" | "rose";
}) {
  const toneMap: Record<string, { bg: string; text: string; ring: string }> = {
    info: { bg: "bg-info/15", text: "text-info", ring: "border-info/25" },
    emerald: { bg: "bg-emerald-500/15", text: "text-emerald-500", ring: "border-emerald-500/25" },
    purple: { bg: "bg-purple-500/15", text: "text-purple-500", ring: "border-purple-500/25" },
    amber: { bg: "bg-amber-500/15", text: "text-amber-500", ring: "border-amber-500/25" },
    teal: { bg: "bg-teal-500/15", text: "text-teal-500", ring: "border-teal-500/25" },
    rose: { bg: "bg-rose-500/15", text: "text-rose-500", ring: "border-rose-500/25" },
  };
  const t = toneMap[tone];
  return (
    <div className="rounded-2xl border border-white/5 bg-card p-4 shadow-sm glass-card flex items-center gap-3">
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${t.bg} border ${t.ring}`}>
        <Icon className={`h-4.5 w-4.5 ${t.text}`} strokeWidth={2} />
      </span>
      <div className="min-w-0">
        <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="font-display text-xl font-bold text-foreground leading-tight mt-0.5">{value}</div>
        <div className="text-[10px] font-semibold text-emerald-500 mt-0.5 flex items-center gap-0.5">
          ▲ {trend}
        </div>
      </div>
    </div>
  );
}

function EntitySection({
  title,
  count,
  Icon,
  iconColor,
  expanded,
  onToggle,
  viewAllLabel,
  children,
}: {
  title: string;
  count: number;
  Icon: LucideIcon;
  iconColor: string;
  expanded: boolean;
  onToggle: () => void;
  viewAllLabel: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-white/5 first:border-t-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-3 text-sm font-bold text-foreground hover:bg-white/2 transition cursor-pointer"
      >
        <span className="flex items-center gap-2">
          <Icon className={`h-3.5 w-3.5 ${iconColor}`} />
          {title} <span className="text-muted-foreground font-normal">({count})</span>
        </span>
        {expanded ? (
          <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        )}
      </button>
      {expanded && (
        <div className="pb-1">
          {children}
          <button className="w-full flex items-center gap-1 px-4 py-1.5 text-[10px] font-bold text-primary hover:underline cursor-pointer">
            {viewAllLabel} <ChevronRight className="h-3 w-3" />
          </button>
        </div>
      )}
    </div>
  );
}

function SidebarItem({
  entity,
  active,
  onClick,
}: {
  entity: Entity;
  active?: boolean;
  onClick?: () => void;
}) {
  const s = entityStyles[entity.kind];
  const IconComp = s.Icon;
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-4 py-1.75 text-xs transition cursor-pointer border-l-2 ${active ? "bg-primary/10 border-primary text-primary font-semibold" : "border-transparent text-foreground/85 hover:bg-white/3"
        }`}
    >
      <IconComp className={`h-3.5 w-3.5 ${active ? "text-primary" : s.text}`} />
      <span className="truncate text-left flex-1">
        <span className="font-medium">{entity.label}</span>
        {entity.sublabel && (
          <span className="text-[10.5px] text-muted-foreground ml-1.5 font-normal">
            · {entity.sublabel}
          </span>
        )}
      </span>
    </button>
  );
}

function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[11px] text-muted-foreground font-medium">{label}</span>
      {children}
    </div>
  );
}
