"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, ClipboardList, UtensilsCrossed, ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { loadShift, formatTime, type ShiftState } from "./shift-store";
import type { Role } from "@/types/role";

type Completed = { entradaAt: number; inicioAt?: number; finAt: number };

function completedKeyForRole(role: Role) {
  if (role === "cocinero") return "completed_comandas_cocina";
  if (role === "barista") return "completed_comandas_barra";
  if (role === "dependiente") return "completed_comandas_dependiente";
  return "completed_comandas_reparto";
}

function getCompleted(role: Role): Completed[] {
  try {
    const raw = localStorage.getItem(completedKeyForRole(role));
    return raw ? (JSON.parse(raw) as Completed[]) : [];
  } catch {
    return [];
  }
}

export function JornadaCompletadaView({ name, role = "cocinero" }: { name: string; role?: Role }) {
  const [shift] = useState<ShiftState | null>(() => (typeof window === "undefined" ? null : loadShift(role)));
  const [completed] = useState<Completed[]>(() => (typeof window === "undefined" ? [] : getCompleted(role)));

  const avg = completed.length
    ? Math.round(completed.reduce((a, c) => a + Math.max(0, c.finAt - c.entradaAt), 0) / completed.length / 60000)
    : 0;
  const platos = shift?.platosElaborados ?? completed.length;
  const firstName = name.split(" ")[0] ?? name;
  const unitLabel = role === "mensajero" ? "Entregas" : role === "dependiente" ? "Pedidos" : "Platos";

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="rounded-2xl border bg-background p-6 text-center shadow-sm">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">
          <CheckCircle2 className="size-7" />
        </div>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">¡Jornada completada!</h1>
        <p className="mt-2 text-sm text-muted-foreground">Resumen de tu turno. Buen trabajo, {firstName}.</p>
        {shift?.openedAt ? (
          <p className="mt-2 text-xs text-muted-foreground">
            Entrada: {formatTime(shift.openedAt)} {shift.closedAt ? `· Cierre: ${formatTime(shift.closedAt)}` : ""}
          </p>
        ) : null}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Card className="gap-0 py-4">
          <CardContent className="px-4 text-center">
            <ClipboardList className="mx-auto mb-2 size-5 text-muted-foreground" />
            <p className="text-2xl font-semibold">{completed.length}</p>
            <p className="mt-1 text-xs text-muted-foreground">Comandas</p>
          </CardContent>
        </Card>
        <Card className="gap-0 py-4">
          <CardContent className="px-4 text-center">
            <UtensilsCrossed className="mx-auto mb-2 size-5 text-muted-foreground" />
            <p className="text-2xl font-semibold">{platos}</p>
            <p className="mt-1 text-xs text-muted-foreground">{unitLabel}</p>
          </CardContent>
        </Card>
        <Card className="gap-0 py-4">
          <CardContent className="px-4 text-center">
            <Clock className="mx-auto mb-2 size-5 text-muted-foreground" />
            <p className="text-2xl font-semibold">{avg > 0 ? `${avg} min` : "—"}</p>
            <p className="mt-1 text-xs text-muted-foreground">Tiempo prom.</p>
          </CardContent>
        </Card>
        <Card className="gap-0 py-4">
          <CardContent className="px-4 text-center">
            <p className="mx-auto mb-2 text-sm font-semibold text-muted-foreground">CUP</p>
            <p className="text-2xl font-semibold">{(platos * 236).toLocaleString("es-CU")}</p>
            <p className="mt-1 text-xs text-muted-foreground">Producción</p>
          </CardContent>
        </Card>
      </div>

      <Card className="py-5">
        <CardContent className="space-y-3 px-5">
          <div className="flex items-center justify-between gap-4 border-b pb-3">
            <span className="text-sm text-muted-foreground">Salario del día (estimado)</span>
            <span className="text-sm font-semibold text-foreground">{Math.round(platos * 100).toLocaleString("es-CU")} CUP</span>
          </div>
          <div className="flex items-center justify-between gap-4 border-b pb-3">
            <span className="text-sm text-muted-foreground">Producción total</span>
            <span className="text-sm font-semibold text-foreground">{(platos * 236).toLocaleString("es-CU")} CUP</span>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Observaciones del trabajador</p>
            <p className="mt-2 rounded-lg bg-muted/50 px-3 py-3 text-sm text-muted-foreground">
              {shift?.notes || "Sin observaciones."}
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Link href={`/${role}`} className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-medium shadow-xs transition-colors hover:bg-muted">
          <ArrowLeft className="size-4" />
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
