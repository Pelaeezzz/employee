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
  const isRoot =
    !allItems.some((i) => i.href !== href && href.startsWith(i.href) && i.href.length < href.length) &&
    allItems.some((i) => i.href !== href && i.href.startsWith(href));
  if (isRoot) return false;
  return pathname.startsWith(href + "/");
}

export function MobileNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <div className="border-t bg-background px-3 py-2 md:hidden">
      <nav className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
        {items.map((item) => {
          const active = isActive(pathname, item.href, items);
          const Icon = ICONS[item.icon];
          return (
            <Link
              key={item.href + item.label}
              href={item.href}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-colors",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon className="size-3.5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
