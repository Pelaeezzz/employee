"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  BookOpen,
  ClipboardCheck,
  TrendingUp,
  Wallet,
  PackageMinus,
  CookingPot,
  ListChecks,
  Boxes,
  type LucideIcon,
} from "lucide-react";
import type { NavItem, NavIconName } from "@/config/roles";
import { cn } from "@/lib/utils";

const ICONS: Record<NavIconName, LucideIcon> = {
  dashboard: LayoutDashboard,
  orders: ClipboardList,
  recipes: BookOpen,
  tasks: ClipboardCheck,
  performance: TrendingUp,
  salary: Wallet,
  outputs: PackageMinus,
  prep: CookingPot,
  checklist: ListChecks,
  inventory: Boxes,
};

function isActive(pathname: string, href: string, allItems: NavItem[]) {
  if (pathname === href) return true;
  // Only treat as prefix-active if this href is not the "home" root of the section
  // (home is the shortest href among items). This prevents /cocinero matching everything.
  const isRoot = !allItems.some((i) => i.href !== href && href.startsWith(i.href) && i.href.length < href.length) &&
    allItems.some((i) => i.href !== href && i.href.startsWith(href));
  if (isRoot) return false;
  return pathname.startsWith(href + "/");
}

export function SidebarNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
      {items.map((item) => {
        const active = isActive(pathname, item.href, items);
        const Icon = ICONS[item.icon];
        return (
          <Link
            key={item.href + item.label}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <Icon className="size-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
