import type { Metadata } from "next";
import { CatalogScreen } from "@/components/catalog/CatalogScreen";

export const metadata: Metadata = { title: "Каталог — Ivanof company" };

export default function CatalogPage() {
  return <CatalogScreen />;
}
