"use client";

import { useSyncExternalStore } from "react";
import { getState, subscribe, type AppState } from "./store";

/** Данные приложения. На сервере и до загрузки в браузере — null. */
export function useAppState(): AppState | null {
  return useSyncExternalStore(subscribe, getState, () => null);
}
