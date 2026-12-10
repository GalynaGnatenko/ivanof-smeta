import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingState } from "@/components/ui/LoadingState";
import { ProjectScreen } from "@/components/projects/ProjectScreen";

export const metadata: Metadata = { title: "Объект — Ivanof company" };

export default function ProjectPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <ProjectScreen />
    </Suspense>
  );
}
