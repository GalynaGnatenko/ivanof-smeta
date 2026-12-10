"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingState } from "@/components/ui/LoadingState";
import { NotFoundState } from "@/components/ui/NotFoundState";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { projectArea, projectTotal } from "@/lib/calc";
import { formatEuro, formatNumber } from "@/lib/format";
import { deleteProject } from "@/lib/store";
import { useAppState } from "@/lib/useAppState";
import { NewRoomForm } from "./NewRoomForm";
import { RoomRow } from "./RoomRow";

export function ProjectScreen() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const data = useAppState();
  const [addingRoom, setAddingRoom] = useState(false);

  if (!data) return <LoadingState />;
  const project = data.projects.find((p) => p.id === id);
  if (!project) return <NotFoundState text="Объект не найден." backHref="/projects" backLabel="К объектам" />;

  const area = projectArea(project);
  const total = projectTotal(project);

  function remove() {
    if (!project || !window.confirm(`Удалить объект «${project.name}»? Это действие нельзя отменить.`)) return;
    deleteProject(project.id);
    router.push("/projects");
  }

  return (
    <section>
      <PageHeader
        title={project.name}
        subtitle={`${project.city} · ${formatNumber(area)} м²${project.clientName ? ` · ${project.clientName}` : ""}`}
        backHref="/projects"
        backLabel="Объекты"
      />

      <Card className="flex items-end justify-between gap-3 p-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted">Себестоимость, без НДС</span>
          <span className="font-display text-3xl font-semibold">{formatEuro(total)}</span>
        </div>
        {area > 0 && <span className="text-xs text-muted">{formatEuro(total / area)}/м²</span>}
      </Card>

      <SectionTitle title="Помещения" aside={`${project.rooms.length} шт.`} />

      {project.rooms.length === 0 ? (
        <EmptyState>Помещений пока нет. Добавьте первое — например, «Гостиная».</EmptyState>
      ) : (
        <ul className="flex flex-col gap-2">
          {project.rooms.map((r, i) => (
            <li key={r.id}>
              <RoomRow projectId={project.id} room={r} index={i} />
            </li>
          ))}
        </ul>
      )}

      <div className="mt-3">
        {addingRoom ? (
          <NewRoomForm projectId={project.id} onDone={() => setAddingRoom(false)} />
        ) : (
          <Button variant="secondary" className="w-full border-dashed" onClick={() => setAddingRoom(true)}>
            + Добавить помещение
          </Button>
        )}
      </div>

      <div className="mt-8 flex flex-col gap-2">
        <Link href={`/projects/${project.id}/estimate`} className={buttonClasses("primary", "w-full")}>
          Смета для клиента
        </Link>
        <Button variant="danger" onClick={remove}>
          Удалить объект
        </Button>
      </div>
    </section>
  );
}
