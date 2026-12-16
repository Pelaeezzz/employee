import type { User } from "@/types/user";
import { ROLE_CONFIG, getNavItems } from "@/config/roles";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { logoutAction } from "@/features/auth/actions";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { ThemeToggle } from "@/components/shared/theme-toggle";

export function AppShell({
  user,
  children,
}: {
  user: User;
  children: React.ReactNode;
}) {
  const config = ROLE_CONFIG[user.role];
  const navItems = getNavItems(user.role);
  const Icon = config.icon;
  const initials = user.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-screen bg-muted/20">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="hidden w-64 shrink-0 border-r bg-background md:flex md:flex-col">
          <div className="flex h-16 items-center gap-3 border-b px-5">
            <div className={`flex size-9 items-center justify-center rounded-xl text-white ${config.accent}`}>
              <Icon className="size-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">Panel Empleados</p>
              <p className="truncate text-xs text-muted-foreground">{config.label}</p>
            </div>
          </div>

          <SidebarNav items={navItems} />

          <div className="border-t p-4">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{user.name}</p>
                <p className="truncate text-xs text-muted-foreground">{user.email}</p>
              </div>
            </div>
            <form action={logoutAction}>
              <Button variant="outline" className="w-full justify-start gap-2" type="submit">
                <LogOut className="size-4" />
                Cerrar sesión
              </Button>
            </form>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
            <div className="flex h-14 items-center justify-between gap-3 px-4 md:h-16 md:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className={`flex size-9 shrink-0 items-center justify-center rounded-xl text-white md:hidden ${config.accent}`}>
                  <Icon className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">{config.label}</p>
                  <p className="hidden text-xs text-muted-foreground sm:block">{config.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <ThemeToggle />
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-medium text-foreground">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{ROLE_CONFIG[user.role].label}</p>
                </div>
                <div className="hidden size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground sm:flex">
                  {initials}
                </div>
                <form action={logoutAction} className="md:hidden">
                  <Button variant="ghost" size="icon" type="submit" aria-label="Cerrar sesión">
                    <LogOut className="size-4" />
                  </Button>
                </form>
              </div>
            </div>

            <MobileNav items={navItems} />
          </header>

          <main className="flex-1 p-4 pb-6 md:p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
