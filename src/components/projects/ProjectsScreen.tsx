"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingState } from "@/components/ui/LoadingState";
import { PageHeader } from "@/components/ui/PageHeader";
import { projectTotal } from "@/lib/calc";
import { formatEuro } from "@/lib/format";
import { useAppState } from "@/lib/useAppState";
import { NewProjectForm } from "./NewProjectForm";
import { ProjectCard } from "./ProjectCard";

export function ProjectsScreen() {
  const data = useAppState();
  const [creating, setCreating] = useState(false);

  if (!data) return <LoadingState />;
  const total = data.projects.reduce((s, p) => s + projectTotal(p), 0);

  return (
    <section>
      <PageHeader title="Объекты" subtitle="Ремонтно-строительные работы · Черногория" />

      <Card className="mb-6 flex items-end justify-between gap-3 p-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted">В работе · {data.projects.length}</span>
          <span className="font-display text-3xl font-semibold">{formatEuro(total)}</span>
        </div>
        <span className="text-xs text-accent">себестоимость, без НДС</span>
      </Card>

      {creating ? (
        <NewProjectForm onDone={() => setCreating(false)} />
      ) : (
        <Button className="mb-6 w-full" onClick={() => setCreating(true)}>
          + Новый объект
        </Button>
      )}

      {data.projects.length === 0 ? (
        <EmptyState>Объектов пока нет. Создайте первый кнопкой выше.</EmptyState>
      ) : (
        <ul className="flex flex-col gap-3">
          {data.projects.map((p) => (
            <li key={p.id}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
