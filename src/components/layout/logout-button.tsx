"use client";

import { useState } from "react";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/features/auth/actions";

export function LogoutButton({
  variant = "full",
}: {
  variant?: "full" | "icon";
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {variant === "icon" ? (
        <Button variant="ghost" size="icon" type="button" aria-label="Cerrar sesión" onClick={() => setOpen(true)}>
          <LogOut className="size-4" />
        </Button>
      ) : (
        <Button variant="outline" className="w-full justify-start gap-2" type="button" onClick={() => setOpen(true)}>
          <LogOut className="size-4" />
          Cerrar sesión
        </Button>
      )}

      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Confirmar cierre de sesión">
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            aria-label="Cerrar"
            onClick={() => setOpen(false)}
          />
          <div className="relative z-10 w-full max-w-sm rounded-xl border bg-background p-5 shadow-lg">
            <h2 className="text-lg font-semibold text-foreground">Cerrar sesión</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              ¿Estás seguro de que deseas cerrar sesión?
            </p>
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button variant="outline" type="button" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <form action={logoutAction}>
                <Button type="submit" className="w-full sm:w-auto">
                  Sí, cerrar sesión
                </Button>
              </form>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
