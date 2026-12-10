import type { Metadata } from "next";
import { ProjectsScreen } from "@/components/projects/ProjectsScreen";

export const metadata: Metadata = { title: "Объекты — Ivanof company" };

export default function ProjectsPage() {
  return <ProjectsScreen />;
}
