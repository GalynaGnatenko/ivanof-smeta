import Link from "next/link";
import { Suspense } from "react";
import { NavLinks } from "./NavLinks";
import { NavList } from "./NavList";

export function AppHeader() {
  return (
    <header className="print-hidden sticky top-0 z-30 border-b border-border bg-bar">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-4 py-2">
        <Link href="/projects" className="flex min-h-11 flex-col justify-center">
          <span className="text-[11px] font-semibold tracking-[3px] text-accent">IVANOF COMPANY</span>
          <span className="text-xs text-muted">Смета · Черногория</span>
        </Link>
        <Suspense fallback={<NavList pathname="" />}>
          <NavLinks />
        </Suspense>
      </div>
    </header>
  );
}
