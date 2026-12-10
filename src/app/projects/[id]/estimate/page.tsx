import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingState } from "@/components/ui/LoadingState";
import { EstimateScreen } from "@/components/estimate/EstimateScreen";

export const metadata: Metadata = { title: "Смета — Ivanof company" };

export default function EstimatePage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <EstimateScreen />
    </Suspense>
  );
}
