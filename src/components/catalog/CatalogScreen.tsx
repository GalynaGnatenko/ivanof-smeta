"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ChipGroup } from "@/components/ui/ChipGroup";
import { LoadingState } from "@/components/ui/LoadingState";
import { PageHeader } from "@/components/ui/PageHeader";
import { CATEGORY_TITLES } from "@/lib/catalog";
import { resetAll } from "@/lib/store";
import type { CatalogCategory } from "@/lib/types";
import { useAppState } from "@/lib/useAppState";
import { CatalogRow } from "./CatalogRow";

const CATEGORY_OPTIONS = (Object.keys(CATEGORY_TITLES) as CatalogCategory[]).map((c) => ({ value: c, label: CATEGORY_TITLES[c] }));

export function CatalogScreen() {
  const data = useAppState();
  const [category, setCategory] = useState<CatalogCategory>("stone");

  if (!data) return <LoadingState />;
  const items = data.catalog.filter((c) => c.category === category);

  function reset() {
    if (window.confirm("Сбросить все объекты и цены к демо-данным? Ваши данные будут удалены.")) resetAll();
  }

  return (
    <section>
      <PageHeader title="Каталог" subtitle="Цены за единицу, €. Нажмите на цену, чтобы изменить." />
      <ChipGroup label="Категория" options={CATEGORY_OPTIONS} value={category} onChange={setCategory} />
      <ul className="mt-4 flex flex-col gap-2">
        {items.map((item) => (
          <li key={item.id}>
            <CatalogRow item={item} />
          </li>
        ))}
      </ul>
      <p className="mt-6 text-xs text-muted">Новые цены применяются к позициям, которые вы добавите после изменения.</p>
      <Button variant="danger" className="mt-8 w-full" onClick={reset}>
        Сбросить к демо-данным
      </Button>
    </section>
  );
}
