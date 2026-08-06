// Pure cost/project selectors — no side effects, no state.
import { resources, deployments } from "@/components/ai-infrastructure/mock-data";
import type { ProjectId, ProjectRef } from "./projects-data";

export function projectAiSpend(id: ProjectId): number {
  return resources
    .filter((r) => r.projectId === id)
    .reduce((sum, r) => sum + r.costMonthly, 0);
}

export function projectTotalSpend(p: ProjectRef): number {
  return p.peopleSpend + projectAiSpend(p.id);
}

export function projectDeployments(id: ProjectId) {
  return deployments.filter((d) => d.projectId === id);
}

export function projectResources(id: ProjectId) {
  return resources.filter((r) => r.projectId === id);
}

export interface ProjectSpendRow {
  id: ProjectId;
  name: string;
  aiSpend: number;
  peopleSpend: number;
  budgetTotal: number;
}

/** Returns rows with AI spend > 0, sorted descending by aiSpend. */
export function spendByProject(projectList: ProjectRef[]): ProjectSpendRow[] {
  return projectList
    .map((p) => ({
      id: p.id,
      name: p.name,
      aiSpend: projectAiSpend(p.id),
      peopleSpend: p.peopleSpend,
      budgetTotal: p.budgetTotal,
    }))
    .filter((x) => x.aiSpend > 0)
    .sort((a, b) => b.aiSpend - a.aiSpend);
}
