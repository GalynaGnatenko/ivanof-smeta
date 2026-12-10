import Link from "next/link";
import { roomTotal } from "@/lib/calc";
import { formatEuro, formatNumber } from "@/lib/format";
import type { Room } from "@/lib/types";

interface RoomRowProps {
  projectId: string;
  room: Room;
  index: number;
}

export function RoomRow({ projectId, room, index }: RoomRowProps) {
  return (
    <Link
      href={`/projects/${projectId}/rooms/${room.id}`}
      className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 transition-colors hover:bg-surface-hover"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border-strong text-xs font-semibold text-accent">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="font-medium break-words">{room.name}</span>
        <span className="text-xs text-muted">
          {formatNumber(room.floorArea)} м² · {room.items.length} позиций
        </span>
      </span>
      <span className="text-sm font-semibold whitespace-nowrap">{formatEuro(roomTotal(room))}</span>
    </Link>
  );
}
