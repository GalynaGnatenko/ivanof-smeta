import { DEFAULT_CATALOG } from "./catalog";
import { newId } from "./id";
import { DEMO_PROJECTS } from "./seed";
import type { CatalogItem, LineItem, Project, Room } from "./types";

/**
 * Хранилище данных в localStorage браузера.
 * Временное решение до подключения базы данных (см. docs/PRD.md).
 */

export interface AppState {
  projects: Project[];
  catalog: CatalogItem[];
}

const STORAGE_KEY = "ivanof-smeta:v1";
const listeners = new Set<() => void>();
let state: AppState | null = null;

function load(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as AppState;
  } catch {
    // Повреждённые данные или нет доступа к хранилищу — начинаем с демо.
  }
  return { projects: DEMO_PROJECTS, catalog: DEFAULT_CATALOG };
}

function commit(next: AppState) {
  state = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Хранилище недоступно — данные живут до перезагрузки страницы.
  }
  listeners.forEach((l) => l());
}

export function getState(): AppState {
  if (!state) state = load();
  return state;
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function updateProject(projectId: string, fn: (p: Project) => Project) {
  const s = getState();
  commit({ ...s, projects: s.projects.map((p) => (p.id === projectId ? fn(p) : p)) });
}

function updateRoom(projectId: string, roomId: string, fn: (r: Room) => Room) {
  updateProject(projectId, (p) => ({ ...p, rooms: p.rooms.map((r) => (r.id === roomId ? fn(r) : r)) }));
}

/* ---------- Объекты ---------- */

export function addProject(input: { name: string; city: string; clientName: string }): string {
  const s = getState();
  const project: Project = { id: newId(), ...input, createdAt: new Date().toISOString(), rooms: [] };
  commit({ ...s, projects: [project, ...s.projects] });
  return project.id;
}

export function editProject(projectId: string, patch: Partial<Pick<Project, "name" | "city" | "clientName">>) {
  updateProject(projectId, (p) => ({ ...p, ...patch }));
}

export function deleteProject(projectId: string) {
  const s = getState();
  commit({ ...s, projects: s.projects.filter((p) => p.id !== projectId) });
}

/* ---------- Помещения ---------- */

export function addRoom(projectId: string, input: { name: string; floorArea: number; wallArea: number }) {
  updateProject(projectId, (p) => ({ ...p, rooms: [...p.rooms, { id: newId(), ...input, items: [] }] }));
}

export function deleteRoom(projectId: string, roomId: string) {
  updateProject(projectId, (p) => ({ ...p, rooms: p.rooms.filter((r) => r.id !== roomId) }));
}

/* ---------- Позиции ---------- */

export function addItem(projectId: string, roomId: string, input: Omit<LineItem, "id">) {
  updateRoom(projectId, roomId, (r) => ({ ...r, items: [...r.items, { id: newId(), ...input }] }));
}

export function deleteItem(projectId: string, roomId: string, itemId: string) {
  updateRoom(projectId, roomId, (r) => ({ ...r, items: r.items.filter((i) => i.id !== itemId) }));
}

/* ---------- Каталог ---------- */

export function setCatalogPrice(itemId: string, price: number) {
  const s = getState();
  commit({ ...s, catalog: s.catalog.map((c) => (c.id === itemId ? { ...c, price } : c)) });
}

/** Сбросить все данные к демо-объекту и каталогу по умолчанию. */
export function resetAll() {
  commit({ projects: DEMO_PROJECTS, catalog: DEFAULT_CATALOG });
}
