import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingState } from "@/components/ui/LoadingState";
import { RoomScreen } from "@/components/rooms/RoomScreen";

export const metadata: Metadata = { title: "Помещение — Ivanof company" };

export default function RoomPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <RoomScreen />
    </Suspense>
  );
}
