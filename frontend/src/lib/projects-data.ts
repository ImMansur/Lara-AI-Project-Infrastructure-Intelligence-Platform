// Shared project catalog — single source of truth for both /projects and AI Infrastructure pages.
// Budget figures are in USD.

export type ProjectId =
  | "banking-assistant"
  | "ai-advisory"
  | "wom-lifecycle"
  | "ford-insights"
  | "benchmark-pipeline"
  | "cloud-migration"
  | "workspace-sso"
  | "customer-portal";

export interface ProjectRef {
  id: ProjectId;
  name: string;
  tag: string;
  status: "On Track" | "At Risk" | "Off Track" | "On Hold" | "Not Started";
  tone: "primary" | "neutral" | "dark" | "outline";
  progress: number;
  phase: string;
  owner: string;
  team: string[];
  dueDate: string;
  /** People + licences + non-infra spend to date */
  peopleSpend: number;
  /** Total project budget ceiling */
  budgetTotal: number;
}

export const projects: ProjectRef[] = [
  {
    id: "banking-assistant",
    name: "Banking Assistant Chatbot",
    tag: "Conversational AI",
    status: "On Track",
    tone: "neutral",
    progress: 75,
    phase: "UAT & Validation",
    owner: "Mansur Javid",
    team: ["Mansur Javid", "Anagha P", "Husen A"],
    dueDate: "Sep 28",
    peopleSpend: 412_000,
    budgetTotal: 520_000,
  },
  {
    id: "ai-advisory",
    name: "AI Advisory Platform",
    tag: "Decision Intelligence",
    status: "At Risk",
    tone: "primary",
    progress: 60,
    phase: "Model Integration",
    owner: "Jeenutha R",
    team: ["Jeenutha R", "Tryphena D"],
    dueDate: "Oct 12",
    peopleSpend: 298_000,
    budgetTotal: 340_000,
  },
  {
    id: "wom-lifecycle",
    name: "WOM Lifecycle Platform",
    tag: "Automotive",
    status: "On Track",
    tone: "neutral",
    progress: 80,
    phase: "Staging Deployment",
    owner: "Husen A",
    team: ["Husen A", "Mansur Javid", "Anagha P", "Tryphena D"],
    dueDate: "Oct 03",
    peopleSpend: 605_000,
    budgetTotal: 750_000,
  },
  {
    id: "ford-insights",
    name: "Ford Intelligent Insights",
    tag: "Telemetry Analytics",
    status: "Off Track",
    tone: "outline",
    progress: 35,
    phase: "Data Ingestion",
    owner: "Tryphena D",
    team: ["Tryphena D", "Jeenutha R"],
    dueDate: "Nov 07",
    peopleSpend: 188_000,
    budgetTotal: 410_000,
  },
  {
    id: "benchmark-pipeline",
    name: "Benchmark Pipeline",
    tag: "ML Ops",
    status: "At Risk",
    tone: "primary",
    progress: 55,
    phase: "GPU Optimization",
    owner: "Anagha P",
    team: ["Anagha P", "Husen A"],
    dueDate: "Oct 21",
    peopleSpend: 142_000,
    budgetTotal: 200_000,
  },
  {
    id: "cloud-migration",
    name: "Cloud Migration Pipeline",
    tag: "Infrastructure",
    status: "On Track",
    tone: "neutral",
    progress: 68,
    phase: "Workload Cutover",
    owner: "Mansur Javid",
    team: ["Mansur Javid", "Tryphena D", "Jeenutha R"],
    dueDate: "Nov 15",
    peopleSpend: 520_000,
    budgetTotal: 690_000,
  },
  {
    id: "workspace-sso",
    name: "Workspace Identity SSO",
    tag: "Security",
    status: "On Hold",
    tone: "dark",
    progress: 22,
    phase: "Vendor Review",
    owner: "Husen A",
    team: ["Husen A"],
    dueDate: "Dec 02",
    peopleSpend: 64_000,
    budgetTotal: 150_000,
  },
  {
    id: "customer-portal",
    name: "Customer Portal Redesign",
    tag: "Experience",
    status: "On Track",
    tone: "neutral",
    progress: 47,
    phase: "Design System",
    owner: "Anagha P",
    team: ["Anagha P", "Jeenutha R", "Mansur Javid"],
    dueDate: "Nov 28",
    peopleSpend: 97_000,
    budgetTotal: 240_000,
  },
];

export function getProject(id: string): ProjectRef | undefined {
  return projects.find((p) => p.id === id);
}
