"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ChipGroup } from "@/components/ui/ChipGroup";
import { TextField } from "@/components/ui/TextField";
import { CITIES } from "@/lib/cities";
import { addProject } from "@/lib/store";

interface NewProjectFormProps {
  onDone: () => void;
}

export function NewProjectForm({ onDone }: NewProjectFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [city, setCity] = useState<string>(CITIES[0]);
  const [clientName, setClientName] = useState("");
  const [touched, setTouched] = useState(false);
  const nameError = touched && name.trim() === "";

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setTouched(true);
    if (name.trim() === "") return;
    const id = addProject({ name: name.trim(), city, clientName: clientName.trim() });
    router.push(`/projects/${id}`);
  }

  return (
    <Card className="mb-6 p-4">
      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <h2 className="text-base font-semibold">Новый объект</h2>
        <TextField
          label="Название объекта"
          name="name"
          placeholder="Например: Вилла Sveti Stefan"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={nameError}
          hint={nameError ? "Введите название" : undefined}
          autoFocus
        />
        <ChipGroup label="Город" options={CITIES.map((c) => ({ value: c, label: c }))} value={city} onChange={setCity} />
        <TextField
          label="Заказчик (необязательно)"
          name="clientName"
          placeholder="Имя клиента"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
        />
        <div className="flex gap-2">
          <Button variant="secondary" onClick={onDone}>
            Отмена
          </Button>
          <Button type="submit" className="flex-1">
            Создать объект
          </Button>
        </div>
      </form>
    </Card>
  );
}
