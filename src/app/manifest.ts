import type { MetadataRoute } from "next";

// Цвета здесь — исключение из правила токенов: манифест читает телефон, а не CSS.
// Значения совпадают с --background и --accent из globals.css.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ivanof company — Смета",
    short_name: "Ivanof Смета",
    description: "Сметы на ремонтно-строительные работы в Черногории.",
    lang: "ru",
    start_url: "/projects",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0c1519",
    theme_color: "#0c1519",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
