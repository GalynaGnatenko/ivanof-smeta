import Link from "next/link";
import { projectArea, projectTotal } from "@/lib/calc";
import { formatEuro, formatNumber } from "@/lib/format";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const itemsCount = project.rooms.reduce((s, r) => s + r.items.length, 0);
  return (
    <Link
      href={`/projects/${project.id}`}
      className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 transition-colors hover:bg-surface-hover"
    >
      <div className="flex flex-col gap-1">
        <span className="font-display text-xl leading-snug font-semibold">{project.name}</span>
        <span className="text-sm text-muted">
          {project.city} · {formatNumber(projectArea(project))} м² · {project.rooms.length} помещ.
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted">{itemsCount} позиций</span>
        <span className="text-lg font-semibold">{formatEuro(projectTotal(project))}</span>
      </div>
    </Link>
  );
}
