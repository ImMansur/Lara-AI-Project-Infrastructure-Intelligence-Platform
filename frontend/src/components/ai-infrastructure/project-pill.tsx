import { Link } from "@tanstack/react-router";
import { Pill } from "@/components/workspace-page";
import { getProject } from "@/lib/projects-data";
import type { ProjectId } from "@/lib/projects-data";

export function ProjectPill({ id }: { id: ProjectId | null | undefined }) {
  if (!id) return <span className="text-[11px] text-muted-foreground">—</span>;
  const project = getProject(id);
  if (!project) return <span className="text-[11px] text-muted-foreground">—</span>;
  return (
    <Link to="/project/$projectId" params={{ projectId: id }} onClick={(e) => e.stopPropagation()}>
      <Pill tone="dark">{project.name}</Pill>
    </Link>
  );
}
