"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ChipGroup } from "@/components/ui/ChipGroup";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingState } from "@/components/ui/LoadingState";
import { NotFoundState } from "@/components/ui/NotFoundState";
import { PageHeader } from "@/components/ui/PageHeader";
import { roomTotal } from "@/lib/calc";
import { formatEuro, formatNumber } from "@/lib/format";
import { deleteItem, deleteRoom } from "@/lib/store";
import type { ItemKind } from "@/lib/types";
import { useAppState } from "@/lib/useAppState";
import { AddItemForm } from "./AddItemForm";
import { LineItemRow } from "./LineItemRow";

const KIND_OPTIONS: { value: ItemKind; label: string }[] = [
  { value: "work", label: "Работы" },
  { value: "material", label: "Материалы" },
];

export function RoomScreen() {
  const { id, roomId } = useParams<{ id: string; roomId: string }>();
  const router = useRouter();
  const data = useAppState();
  const [kind, setKind] = useState<ItemKind>("work");
  const [adding, setAdding] = useState(false);

  if (!data) return <LoadingState />;
  const project = data.projects.find((p) => p.id === id);
  const room = project?.rooms.find((r) => r.id === roomId);
  if (!project || !room) {
    return <NotFoundState text="Помещение не найдено." backHref={project ? `/projects/${project.id}` : "/projects"} backLabel="Назад" />;
  }

  const items = room.items.filter((i) => i.kind === kind);

  function removeRoom() {
    if (!project || !room || !window.confirm(`Удалить помещение «${room.name}» со всеми позициями?`)) return;
    deleteRoom(project.id, room.id);
    router.push(`/projects/${project.id}`);
  }

  return (
    <section>
      <PageHeader title={room.name} subtitle={project.name} backHref={`/projects/${project.id}`} backLabel="Объект" />

      <div className="mb-6 grid grid-cols-3 gap-2">
        {[
          ["Пол", `${formatNumber(room.floorArea)} м²`],
          ["Стены", `${formatNumber(room.wallArea)} м²`],
          ["Итого", formatEuro(roomTotal(room))],
        ].map(([label, value]) => (
          <Card key={label} className="flex flex-col gap-1 p-3">
            <span className="text-xs text-muted">{label}</span>
            <span className="font-semibold break-words">{value}</span>
          </Card>
        ))}
      </div>

      <ChipGroup label="Раздел" options={KIND_OPTIONS} value={kind} onChange={setKind} stretch />

      <div className="mt-4 flex flex-col gap-2">
        {items.length === 0 ? (
          <EmptyState>{kind === "work" ? "Работ пока нет." : "Материалов пока нет."} Добавьте из каталога.</EmptyState>
        ) : (
          <ul className="flex flex-col gap-2">
            {items.map((item) => (
              <li key={item.id}>
                <LineItemRow item={item} onDelete={() => deleteItem(project.id, room.id, item.id)} />
              </li>
            ))}
          </ul>
        )}
        <div className="flex justify-between px-1 pt-1 text-sm">
          <span className="text-muted">{kind === "work" ? "Работы итого" : "Материалы итого"}</span>
          <span className="font-semibold">{formatEuro(roomTotal(room, kind))}</span>
        </div>
      </div>

      <div className="mt-4">
        {adding ? (
          <AddItemForm key={kind} projectId={project.id} room={room} kind={kind} catalog={data.catalog} onDone={() => setAdding(false)} />
        ) : (
          <Button variant="secondary" className="w-full border-dashed" onClick={() => setAdding(true)}>
            + Добавить {kind === "work" ? "работу" : "материал"}
          </Button>
        )}
      </div>

      <Button variant="danger" className="mt-8 w-full" onClick={removeRoom}>
        Удалить помещение
      </Button>
    </section>
  );
}
