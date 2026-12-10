import type { Project } from "./types";

/** Демо-объект для первого запуска, чтобы было видно, как всё работает. */
export const DEMO_PROJECTS: Project[] = [
  {
    id: "demo-porto",
    name: "Пентхаус Porto Montenegro",
    city: "Тиват",
    clientName: "",
    createdAt: "2026-12-10T09:00:00.000Z",
    rooms: [
      {
        id: "demo-living",
        name: "Гостиная-кухня",
        floorArea: 92,
        wallArea: 138,
        items: [
          { id: "d1", kind: "work", name: "Шпаклёвка стен под покраску, Q4", unit: "м²", qty: 138, price: 18, wastePct: 0 },
          { id: "d2", kind: "work", name: "Укладка паркета ёлочкой", unit: "м²", qty: 92, price: 38, wastePct: 0 },
          { id: "d3", kind: "work", name: "Потолок с теневым профилем", unit: "м²", qty: 92, price: 55, wastePct: 0 },
          { id: "d4", kind: "material", name: "Паркет дуб ёлочка, массив", unit: "м²", qty: 92, price: 140, wastePct: 8 },
          { id: "d5", kind: "material", name: "Мрамор Calacatta, слэб 20 мм", unit: "м²", qty: 8.4, price: 950, wastePct: 15 },
        ],
      },
      {
        id: "demo-bath",
        name: "Ванная",
        floorArea: 22,
        wallArea: 64,
        items: [
          { id: "d6", kind: "work", name: "Гидроизоляция", unit: "м²", qty: 40, price: 28, wastePct: 0 },
          { id: "d7", kind: "material", name: "Микроцемент", unit: "м²", qty: 86, price: 85, wastePct: 5 },
          { id: "d8", kind: "work", name: "Сантехника, точка", unit: "шт.", qty: 9, price: 90, wastePct: 0 },
        ],
      },
    ],
  },
];
