import Link from "next/link";
import { NAV_ITEMS, isNavItemActive } from "@/lib/navigation";

interface NavListProps {
  /** Текущий адрес; пустая строка — без подсветки (пока адрес неизвестен). */
  pathname: string;
}

export function NavList({ pathname }: NavListProps) {
  return (
    <nav aria-label="Главное меню">
      <ul className="flex gap-1">
        {NAV_ITEMS.map((item) => {
          const active = pathname !== "" && isNavItemActive(item, pathname);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-lg px-3 text-sm transition-colors ${
                  active ? "bg-accent-soft font-semibold text-foreground" : "text-muted hover:bg-surface-hover hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
