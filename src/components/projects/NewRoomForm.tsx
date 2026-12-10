"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { VoiceButton } from "@/components/ui/VoiceButton";
import { TextField } from "@/components/ui/TextField";
import { addRoom } from "@/lib/store";
import { formatNumber } from "@/lib/format";
import { isPositive, parseNumber } from "@/lib/validation";
import { parseRoomVoice } from "@/lib/voiceParse";

interface NewRoomFormProps {
  projectId: string;
  onDone: () => void;
}

export function NewRoomForm({ projectId, onDone }: NewRoomFormProps) {
  const [name, setName] = useState("");
  const [floor, setFloor] = useState("");
  const [walls, setWalls] = useState("");
  const [touched, setTouched] = useState(false);
  const [heard, setHeard] = useState<string | null>(null);

  function applyVoice(text: string) {
    const result = parseRoomVoice(text);
    if (result.name) setName(result.name);
    if (result.floor !== null) setFloor(formatNumber(result.floor));
    if (result.walls !== null) setWalls(formatNumber(result.walls));
    setHeard(`Услышала: «${text}». Проверьте поля.`);
  }

  const floorArea = parseNumber(floor);
  const wallArea = walls.trim() === "" ? 0 : parseNumber(walls);
  const errors = {
    name: name.trim() === "",
    floor: !isPositive(floorArea),
    walls: !(Number.isFinite(wallArea) && wallArea >= 0),
  };

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setTouched(true);
    if (errors.name || errors.floor || errors.walls) return;
    addRoom(projectId, { name: name.trim(), floorArea, wallArea });
    onDone();
  }

  return (
    <Card className="p-4">
      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <h2 className="text-base font-semibold">Новое помещение</h2>
        <VoiceButton onText={applyVoice} example="Например: «ванная пол двадцать два стены шестьдесят четыре»" />
        {heard && (
          <p role="status" className="rounded-xl bg-accent-soft px-3 py-2 text-sm">
            {heard}
          </p>
        )}
        <TextField
          label="Название"
          name="roomName"
          placeholder="Гостиная, ванная, терраса…"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={touched && errors.name}
          hint={touched && errors.name ? "Введите название" : undefined}
          autoFocus
        />
        <div className="grid grid-cols-2 gap-3">
          <TextField
            label="Площадь пола, м²"
            name="floorArea"
            inputMode="decimal"
            placeholder="0"
            value={floor}
            onChange={(e) => setFloor(e.target.value)}
            error={touched && errors.floor}
            hint={touched && errors.floor ? "Число больше 0" : undefined}
          />
          <TextField
            label="Площадь стен, м²"
            name="wallArea"
            inputMode="decimal"
            placeholder="0"
            value={walls}
            onChange={(e) => setWalls(e.target.value)}
            error={touched && errors.walls}
            hint={touched && errors.walls ? "Введите число" : undefined}
          />
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={onDone}>
            Отмена
          </Button>
          <Button type="submit" className="flex-1">
            Добавить
          </Button>
        </div>
      </form>
    </Card>
  );
}
