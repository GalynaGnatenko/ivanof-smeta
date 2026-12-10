"use client";

import { usePathname } from "next/navigation";
import { NavList } from "./NavList";

/** Меню с подсветкой текущего раздела. */
export function NavLinks() {
  return <NavList pathname={usePathname()} />;
}
