// Mock data for the AI Infrastructure module.
// Sales-demo quality; no real terraform / API wiring.

import type { ProjectId } from "@/lib/projects-data";

export type Provider = "AWS" | "GCP" | "Azure" | "Multi-Cloud";
export type Environment = "Development" | "Staging" | "Production";
export type DeploymentStatus = "Healthy" | "In Progress" | "Drift Detected" | "Failed";
export type WorkloadKind = "LLM Serving" | "RAG Stack" | "Training" | "Vector Index" | "Fine-tune";

export interface DeploymentRow {
  id: string;
  env: Environment;
  provider: Provider;
  workload: WorkloadKind;
  status: DeploymentStatus;
  version: string;
  time: string;
  region: string;
  resources: number;
  owner: string;
  projectId: ProjectId | null;
}

export const deployments: DeploymentRow[] = [
  {
    id: "DEP-4021",
    env: "Production",
    provider: "AWS",
    workload: "LLM Serving",
    status: "Healthy",
    version: "v2.4.0",
    time: "2h ago",
    region: "us-east-1",
    resources: 42,
    owner: "Sarah Johnson",
    projectId: "banking-assistant",
  },
  {
    id: "DEP-4022",
    env: "Staging",
    provider: "GCP",
    workload: "RAG Stack",
    status: "In Progress",
    version: "v2.5.0-rc1",
    time: "15m ago",
    region: "us-central1",
    resources: 12,
    owner: "Michael Brown",
    projectId: "ai-advisory",
  },
  {
    id: "DEP-4023",
    env: "Development",
    provider: "Azure",
    workload: "Vector Index",
    status: "Healthy",
    version: "v2.5.0-beta",
    time: "5h ago",
    region: "eastus",
    resources: 8,
    owner: "Emily Davis",
    projectId: "customer-portal",
  },
  {
    id: "DEP-4024",
    env: "Production",
    provider: "AWS",
    workload: "Training",
    status: "Drift Detected",
    version: "v2.3.9",
    time: "1d ago",
    region: "us-west-2",
    resources: 38,
    owner: "David Wilson",
    projectId: "wom-lifecycle",
  },
  {
    id: "DEP-4025",
    env: "Staging",
    provider: "Multi-Cloud",
    workload: "RAG Stack",
    status: "Healthy",
    version: "v2.4.1",
    time: "3d ago",
    region: "us-east-1 · us-central1",
    resources: 24,
    owner: "James Carter",
    projectId: "cloud-migration",
  },
  {
    id: "DEP-4026",
    env: "Production",
    provider: "GCP",
    workload: "LLM Serving",
    status: "Healthy",
    version: "v2.4.0",
    time: "6h ago",
    region: "europe-west4",
    resources: 31,
    owner: "Emma Lee",
    projectId: "ford-insights",
  },
  {
    id: "DEP-4027",
    env: "Development",
    provider: "Azure",
    workload: "Fine-tune",
    status: "Failed",
    version: "v2.5.0-beta",
    time: "8h ago",
    region: "westeurope",
    resources: 0,
    owner: "Robert Smith",
    projectId: "benchmark-pipeline",
  },
];

export type ResourceCategory = "Model Endpoints" | "GPU Clusters" | "Vector Databases" | "Storage";

export interface ResourceRow {
  id: string;
  name: string;
  type: string;
  provider: Provider;
  region: string;
  status: "Running" | "Healthy" | "Available" | "Provisioning";
  ip: string;
  /** Monthly cost in USD */
  costMonthly: number;
  environment: Environment;
  category: ResourceCategory;
  projectId: ProjectId | null;
}

export const resources: ResourceRow[] = [
  {
    id: "endpoint-llama-3-70b",
    name: "llama-3-70b-endpoint",
    type: "aws_bedrock_endpoint",
    provider: "AWS",
    region: "us-east-1",
    status: "Running",
    ip: "10.42.1.14",
    costMonthly: 4_120,
    environment: "Production",
    category: "Model Endpoints",
    projectId: "banking-assistant",
  },
  {
    id: "endpoint-gemini-pro",
    name: "gemini-pro-endpoint",
    type: "google_vertex_endpoint",
    provider: "GCP",
    region: "us-central1",
    status: "Healthy",
    ip: "34.72.11.9",
    costMonthly: 1_880,
    environment: "Production",
    category: "Model Endpoints",
    projectId: "ford-insights",
  },
  {
    id: "endpoint-mistral-7b",
    name: "mistral-7b-endpoint",
    type: "azurerm_machine_learning_online_endpoint",
    provider: "Azure",
    region: "eastus",
    status: "Running",
    ip: "13.68.55.212",
    costMonthly: 920,
    environment: "Staging",
    category: "Model Endpoints",
    projectId: "ai-advisory",
  },
  {
    id: "gpu-node-h100-01",
    name: "eks-gpu-h100-pool",
    type: "aws_eks_node_group",
    provider: "AWS",
    region: "us-east-1",
    status: "Running",
    ip: "10.42.2.10",
    costMonthly: 8_640,
    environment: "Production",
    category: "GPU Clusters",
    projectId: "wom-lifecycle",
  },
  {
    id: "gpu-node-a100-01",
    name: "gke-a100-pool",
    type: "google_container_node_pool",
    provider: "GCP",
    region: "us-central1",
    status: "Healthy",
    ip: "10.128.4.22",
    costMonthly: 3_240,
    environment: "Production",
    category: "GPU Clusters",
    projectId: "ford-insights",
  },
  {
    id: "gpu-node-a10-01",
    name: "aks-a10-pool",
    type: "azurerm_kubernetes_cluster_node_pool",
    provider: "Azure",
    region: "eastus",
    status: "Provisioning",
    ip: "10.240.0.7",
    costMonthly: 1_780,
    environment: "Staging",
    category: "GPU Clusters",
    projectId: "ai-advisory",
  },
  {
    id: "vec-pinecone-prod",
    name: "pinecone-prod-index",
    type: "pinecone_index",
    provider: "AWS",
    region: "us-east-1",
    status: "Available",
    ip: "n/a",
    costMonthly: 620,
    environment: "Production",
    category: "Vector Databases",
    projectId: "banking-assistant",
  },
  {
    id: "vec-vertex-store",
    name: "vertex-matching-engine",
    type: "google_vertex_matching_engine_index",
    provider: "GCP",
    region: "us-central1",
    status: "Healthy",
    ip: "n/a",
    costMonthly: 490,
    environment: "Staging",
    category: "Vector Databases",
    projectId: "ford-insights",
  },
  {
    id: "vec-azure-search",
    name: "azure-ai-search-prod",
    type: "azurerm_search_service",
    provider: "Azure",
    region: "eastus",
    status: "Running",
    ip: "n/a",
    costMonthly: 310,
    environment: "Production",
    category: "Vector Databases",
    projectId: "customer-portal",
  },
  {
    id: "storage-embeddings-s3",
    name: "embeddings-cold-storage",
    type: "aws_s3_bucket",
    provider: "AWS",
    region: "us-east-1",
    status: "Available",
    ip: "n/a",
    costMonthly: 180,
    environment: "Production",
    category: "Storage",
    projectId: "wom-lifecycle",
  },
  {
    id: "storage-corpus-gcs",
    name: "training-corpus-bucket",
    type: "google_storage_bucket",
    provider: "GCP",
    region: "us-central1",
    status: "Available",
    ip: "n/a",
    costMonthly: 220,
    environment: "Production",
    category: "Storage",
    projectId: "benchmark-pipeline",
  },
  {
    id: "storage-artifacts-blob",
    name: "model-artifacts-blob",
    type: "azurerm_storage_account",
    provider: "Azure",
    region: "eastus",
    status: "Available",
    ip: "n/a",
    costMonthly: 140,
    environment: "Staging",
    category: "Storage",
    projectId: "cloud-migration",
  },
];

// Cost & analytics
export const cost = {
  totalMonthlyBurn: 24_180,
  projectedIncrease: 8.4,
  wastePercentage: 12,
  breakdown: [
    { provider: "AWS", cost: 12850, percentage: 53 },
    { provider: "GCP", cost: 7320, percentage: 30 },
    { provider: "Azure", cost: 4010, percentage: 17 },
  ],
  savingsRecommendations: [
    {
      title: "Reserve GPU capacity",
      save: "$1,120/mo",
      desc: "Convert on-demand H100 hours in prod to 1-yr commitments",
      impact: "High",
    },
    {
      title: "Right-size idle model endpoints",
      save: "$420/mo",
      desc: "3 Bedrock provisioned-throughput endpoints averaging <5% utilization",
      impact: "High",
    },
    {
      title: "Orphaned vector indexes",
      save: "$185/mo",
      desc: "2 Pinecone indexes unused >30 days in staging",
      impact: "Medium",
    },
    {
      title: "Idle load balancers",
      save: "$62/mo",
      desc: "Teardown 4 inactive ALBs in dev",
      impact: "Low",
    },
  ],
};

export const dailyBurn = [
  { day: "Mon", cost: 720, tokens: 4.1, gpuHours: 148 },
  { day: "Tue", cost: 645, tokens: 3.6, gpuHours: 132 },
  { day: "Wed", cost: 812, tokens: 4.8, gpuHours: 168 },
  { day: "Thu", cost: 940, tokens: 5.9, gpuHours: 202 },
  { day: "Fri", cost: 862, tokens: 5.2, gpuHours: 184 },
  { day: "Sat", cost: 610, tokens: 3.1, gpuHours: 118 },
  { day: "Sun", cost: 578, tokens: 2.9, gpuHours: 106 },
];

export const workloadSpend = [
  { name: "Inference", value: 12_400 },
  { name: "Training", value: 6_800 },
  { name: "RAG", value: 3_140 },
  { name: "Fine-tune", value: 1_840 },
];

export const environmentBudgets = [
  { env: "Production", burn: 18_940, cap: 22_000, utilization: 86 },
  { env: "Staging", burn: 3_620, cap: 5_000, utilization: 72 },
  { env: "Development", burn: 1_620, cap: 3_000, utilization: 54 },
];

// Security & policy
export const compliance = {
  score: 94,
  frameworks: [
    { name: "OPA", checks: 5, passed: 5 },
    { name: "Checkov", checks: 3, passed: 2 },
    { name: "TFSec", checks: 2, passed: 2 },
    { name: "Model Governance", checks: 4, passed: 4 },
  ],
  standards: [
    { name: "Public storage blocked", status: "Passed", checks: 3, framework: "OPA" },
    { name: "Unencrypted RDS denied", status: "Passed", checks: 2, framework: "OPA" },
    { name: "Open ingress restricted", status: "Warning", checks: 1, framework: "Checkov" },
    { name: "IAM wildcards banned", status: "Passed", checks: 4, framework: "OPA" },
    { name: "Required tags present", status: "Passed", checks: 12, framework: "OPA" },
    { name: "PII data residency (EU)", status: "Passed", checks: 3, framework: "Model Governance" },
    { name: "Model endpoint access audit", status: "Passed", checks: 5, framework: "Model Governance" },
  ] as const,
  vulnerabilities: [
    {
      id: "SEC-01",
      severity: "Medium",
      title: "Security group allows SSH from 0.0.0.0/0",
      resource: "dev-web-sg",
      status: "Awaiting action",
    },
    {
      id: "SEC-02",
      severity: "Low",
      title: "IMDSv2 hop limit is 2, recommend 1",
      resource: "dev-web-instance",
      status: "Resolved",
    },
    {
      id: "SEC-03",
      severity: "High",
      title: "Bedrock endpoint exposes public invoke URL",
      resource: "llama-3-70b-endpoint",
      status: "Awaiting action",
    },
    {
      id: "SEC-04",
      severity: "Low",
      title: "Missing 'CostCenter' tag on 4 resources",
      resource: "aks-a10-pool, ...",
      status: "Awaiting action",
    },
  ] as const,
};

export const apiKeys = [
  {
    provider: "OpenAI",
    label: "prod-openai-primary",
    masked: "sk-••••••••••••••••••••••••••••••4a7Q",
    lastRotated: "12 days ago",
    scope: "Inference · Fine-tune",
  },
  {
    provider: "Anthropic",
    label: "prod-anthropic-claude",
    masked: "sk-ant-••••••••••••••••••••••x8Km",
    lastRotated: "4 days ago",
    scope: "Inference",
  },
  {
    provider: "AWS Bedrock",
    label: "prod-bedrock-iam",
    masked: "AKIA••••••••••••3Q9V",
    lastRotated: "22 days ago",
    scope: "Inference · Provisioned throughput",
  },
  {
    provider: "Google Vertex",
    label: "prod-vertex-sa",
    masked: "vertex-sa@buildr-••••.iam",
    lastRotated: "9 days ago",
    scope: "Inference · Vector store",
  },
  {
    provider: "Azure OpenAI",
    label: "prod-azoai-eastus",
    masked: "azoai-••••••••••••••••••••2R5c",
    lastRotated: "31 days ago",
    scope: "Inference",
  },
];

export const regoPolicy = `# infrastructure.rego — deny public model endpoints
package terradeploy.infrastructure

deny[msg] {
  input.resource_changes[_].type == "aws_bedrock_endpoint"
  input.resource_changes[_].change.after.public_access == true
  msg := "Bedrock endpoints must not expose a public invoke URL"
}

deny[msg] {
  some i
  sg := input.resource_changes[i]
  sg.type == "aws_security_group"
  ingress := sg.change.after.ingress[_]
  ingress.cidr_blocks[_] == "0.0.0.0/0"
  ingress.from_port == 22
  msg := sprintf("Open SSH ingress detected on %s", [sg.name])
}

deny[msg] {
  tags := input.resource_changes[_].change.after.tags
  not tags.Environment
  msg := "Missing required tag: Environment"
}`;

// Monitoring
export const latencySeries = [
  { t: "00:00", p50: 82, p95: 210 },
  { t: "02:00", p50: 76, p95: 195 },
  { t: "04:00", p50: 71, p95: 188 },
  { t: "06:00", p50: 79, p95: 214 },
  { t: "08:00", p50: 94, p95: 268 },
  { t: "10:00", p50: 108, p95: 312 },
  { t: "12:00", p50: 121, p95: 356 },
  { t: "14:00", p50: 132, p95: 388 },
  { t: "16:00", p50: 128, p95: 372 },
  { t: "18:00", p50: 116, p95: 340 },
  { t: "20:00", p50: 102, p95: 296 },
  { t: "22:00", p50: 88, p95: 244 },
];

export interface EndpointHealth {
  name: string;
  provider: Provider;
  region: string;
  requestsPerMin: number;
  errorPct: number;
  status: "Healthy" | "Degraded" | "Down";
  sparkline: number[];
}

export const endpointHealth: EndpointHealth[] = [
  {
    name: "llama-3-70b",
    provider: "AWS",
    region: "us-east-1",
    requestsPerMin: 1240,
    errorPct: 0.4,
    status: "Healthy",
    sparkline: [40, 46, 52, 48, 61, 58, 66, 72, 68, 74, 79, 82],
  },
  {
    name: "gemini-pro",
    provider: "GCP",
    region: "us-central1",
    requestsPerMin: 820,
    errorPct: 0.7,
    status: "Healthy",
    sparkline: [30, 34, 38, 42, 40, 48, 52, 50, 54, 58, 62, 60],
  },
  {
    name: "mistral-7b",
    provider: "Azure",
    region: "eastus",
    requestsPerMin: 410,
    errorPct: 2.1,
    status: "Degraded",
    sparkline: [22, 26, 20, 28, 24, 32, 34, 30, 36, 34, 32, 30],
  },
  {
    name: "claude-3-sonnet",
    provider: "AWS",
    region: "us-west-2",
    requestsPerMin: 680,
    errorPct: 0.2,
    status: "Healthy",
    sparkline: [28, 30, 36, 40, 44, 48, 52, 56, 54, 58, 62, 66],
  },
  {
    name: "embed-ada-002",
    provider: "Azure",
    region: "westeurope",
    requestsPerMin: 2130,
    errorPct: 0.1,
    status: "Healthy",
    sparkline: [80, 86, 90, 92, 98, 104, 108, 110, 114, 118, 122, 128],
  },
  {
    name: "code-llama-34b",
    provider: "GCP",
    region: "europe-west4",
    requestsPerMin: 0,
    errorPct: 0,
    status: "Down",
    sparkline: [40, 38, 32, 28, 20, 12, 8, 4, 2, 0, 0, 0],
  },
];

export interface MonitoringAlert {
  id: string;
  kind: "Drift" | "Cost anomaly" | "Health check" | "Policy violation";
  title: string;
  time: string;
  severity: "info" | "warning" | "critical";
}

export const monitoringAlerts: MonitoringAlert[] = [
  {
    id: "ALT-1041",
    kind: "Drift",
    title: "Terraform drift detected in prod (dev-web-sg mutated out-of-band)",
    time: "12m ago",
    severity: "warning",
  },
  {
    id: "ALT-1042",
    kind: "Cost anomaly",
    title: "GKE A100 pool spend +38% vs 7-day avg",
    time: "42m ago",
    severity: "warning",
  },
  {
    id: "ALT-1043",
    kind: "Health check",
    title: "code-llama-34b endpoint failing readiness probe",
    time: "1h ago",
    severity: "critical",
  },
  {
    id: "ALT-1044",
    kind: "Policy violation",
    title: "New Bedrock endpoint attempted with public_access=true",
    time: "3h ago",
    severity: "warning",
  },
  {
    id: "ALT-1045",
    kind: "Drift",
    title: "Vector index config drift resolved automatically",
    time: "5h ago",
    severity: "info",
  },
];

export const providerStatus = [
  { provider: "AWS" as Provider, region: "us-east-1", status: "Operational" },
  { provider: "AWS" as Provider, region: "us-west-2", status: "Operational" },
  { provider: "GCP" as Provider, region: "us-central1", status: "Operational" },
  { provider: "GCP" as Provider, region: "europe-west4", status: "Degraded" },
  { provider: "Azure" as Provider, region: "eastus", status: "Operational" },
  { provider: "Azure" as Provider, region: "westeurope", status: "Operational" },
];

// Activity feed
export interface ActivityEvent {
  id: string;
  actor: string;
  action: string;
  target: string;
  time: string;
  kind: "deploy" | "policy" | "drift" | "cost" | "config";
}

export const activityFeed: ActivityEvent[] = [
  {
    id: "ACT-1",
    actor: "Sarah Johnson",
    action: "deployed",
    target: "llama-3-70b-endpoint · Banking Assistant",
    time: "2h ago",
    kind: "deploy",
  },
  {
    id: "ACT-2",
    actor: "OPA gatekeeper",
    action: "blocked",
    target: "public Bedrock endpoint · Banking Assistant",
    time: "3h ago",
    kind: "policy",
  },
  {
    id: "ACT-3",
    actor: "System",
    action: "detected drift on",
    target: "eks-gpu-h100-pool · WOM Lifecycle",
    time: "12m ago",
    kind: "drift",
  },
  {
    id: "ACT-4",
    actor: "Cost engine",
    action: "flagged anomaly on",
    target: "gke-a100-pool · Ford Insights (+38%)",
    time: "42m ago",
    kind: "cost",
  },
  {
    id: "ACT-5",
    actor: "Michael Brown",
    action: "updated config for",
    target: "pinecone-prod-index · Banking Assistant",
    time: "6h ago",
    kind: "config",
  },
  {
    id: "ACT-6",
    actor: "Emily Davis",
    action: "rotated key",
    target: "prod-anthropic-claude · AI Advisory",
    time: "4d ago",
    kind: "config",
  },
];

// Terminal log stream — cycles when consumed.
export const terminalLogPool: { type: "info" | "success" | "warning"; text: string }[] = [
  { type: "info", text: "[TerraDeploy] Initializing multi-cloud engine v2.4.0…" },
  { type: "info", text: "[state] Locking remote backend s3://buildr-tfstate/prod" },
  { type: "success", text: "[plan] 12 to add, 3 to change, 0 to destroy" },
  { type: "info", text: "[policy] OPA gatekeeper evaluating 47 rules…" },
  { type: "success", text: "[policy] all 47 checks passed" },
  { type: "info", text: "[apply] provisioning aws_eks_node_group.gpu_h100_pool" },
  { type: "info", text: "[apply] awaiting GPU capacity in us-east-1…" },
  { type: "success", text: "[apply] eks-gpu-h100-pool: 8/8 nodes ready" },
  { type: "info", text: "[apply] deploying vllm serving container to llama-3-70b" },
  { type: "warning", text: "[cost] projected monthly burn crosses $24k threshold" },
  { type: "info", text: "[health] running smoke test on llama-3-70b-endpoint" },
  { type: "success", text: "[health] p95 latency 208ms — within SLO" },
  { type: "success", text: "[apply] complete. 15 resources managed." },
  { type: "info", text: "[drift] scanning for out-of-band changes across 3 clouds" },
  { type: "warning", text: "[drift] dev-web-sg differs from state — see /ai-monitoring" },
];
