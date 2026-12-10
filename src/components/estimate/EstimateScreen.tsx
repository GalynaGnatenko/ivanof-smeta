"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ChipGroup } from "@/components/ui/ChipGroup";
import { LoadingState } from "@/components/ui/LoadingState";
import { NotFoundState } from "@/components/ui/NotFoundState";
import { PageHeader } from "@/components/ui/PageHeader";
import { Switch } from "@/components/ui/Switch";
import { MARKUP_OPTIONS, buildEstimate } from "@/lib/calc";
import { formatEuro } from "@/lib/format";
import { useAppState } from "@/lib/useAppState";
import { EstimateDocument } from "./EstimateDocument";

export function EstimateScreen() {
  const { id } = useParams<{ id: string }>();
  const data = useAppState();
  const [markupPct, setMarkupPct] = useState<number>(20);
  const [includeVat, setIncludeVat] = useState(true);
  const [byRooms, setByRooms] = useState(true);

  if (!data) return <LoadingState />;
  const project = data.projects.find((p) => p.id === id);
  if (!project) return <NotFoundState text="Объект не найден." backHref="/projects" backLabel="К объектам" />;

  const estimate = buildEstimate(project, { markupPct, includeVat });

  return (
    <section>
      <div className="print-hidden">
        <PageHeader title="Смета для клиента" subtitle={project.name} backHref={`/projects/${project.id}`} backLabel="Объект" />

        <ChipGroup
          label="Наценка компании"
          options={MARKUP_OPTIONS.map((m) => ({ value: m, label: `${m}%` }))}
          value={markupPct}
          onChange={setMarkupPct}
          stretch
        />

        <Card className="my-4 divide-y divide-border">
          <Switch label="Показывать по помещениям" checked={byRooms} onChange={setByRooms} />
          <Switch label="Включить НДС 21%" checked={includeVat} onChange={setIncludeVat} />
        </Card>
      </div>

      <EstimateDocument project={project} estimate={estimate} byRooms={byRooms} includeVat={includeVat} />

      <div className="print-hidden mt-4 flex flex-col gap-4">
        <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 text-sm text-muted">
          <span>Себестоимость {formatEuro(estimate.cost)}</span>
          <span>
            Ваша прибыль <strong className="text-accent">{formatEuro(estimate.profit)}</strong>
          </span>
        </div>
        <Button onClick={() => window.print()} className="w-full">
          Печать / сохранить PDF
        </Button>
        <p className="text-center text-xs text-muted">В окне печати выберите «Сохранить как PDF», затем отправьте файл клиенту.</p>
      </div>
    </section>
  );
}
