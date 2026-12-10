import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { AppHeader } from "@/components/layout/AppHeader";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "cyrillic"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "Ivanof company — Смета",
  description: "Сметы на ремонтно-строительные работы в Черногории.",
  applicationName: "Ivanof Смета",
  appleWebApp: { capable: true, title: "Ivanof Смета", statusBarStyle: "black" },
};

export const viewport: Viewport = {
  themeColor: "#0c1519",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <AppHeader />
        <main className="mx-auto w-full max-w-2xl flex-1 px-4 pt-6 pb-16">{children}</main>
      </body>
    </html>
  );
}
