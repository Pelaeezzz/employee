"use client";

import { useState } from "react";
import { CheckCircle2, Circle, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Item = { id: string; name: string; minimum: string; actual: string; ready: boolean };

const INITIAL: Item[] = [
  { id: "m1", name: "Base de pizza", minimum: "10 unidades", actual: "10 unidades", ready: true },
  { id: "m2", name: "Salsa de tomate", minimum: "2 L", actual: "1.5 L", ready: false },
  { id: "m3", name: "Queso rallado", minimum: "1.5 kg", actual: "1.5 kg", ready: true },
  { id: "m4", name: "Masa de corn dog", minimum: "1 kg", actual: "800 g", ready: false },
  { id: "m5", name: "Papas prefritas", minimum: "3 kg", actual: "3 kg", ready: true },
];

export function MiseEnPlaceView({ contextLabel = "Cocina" }: { contextLabel?: string }) {
  const [items, setItems] = useState(INITIAL);
  const readyCount = items.filter((i) => i.ready).length;

  function toggle(id: string) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ready: !i.ready } : i)));
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{contextLabel}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">Mise en place</h1>
        <p className="mt-1 text-sm text-muted-foreground">Mínimos necesarios para iniciar el turno.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Card className="gap-0 py-4"><CardContent className="px-4"><p className="text-xs text-muted-foreground">Listos</p><p className="mt-1 text-2xl font-semibold text-emerald-600">{readyCount}</p></CardContent></Card>
        <Card className="gap-0 py-4"><CardContent className="px-4"><p className="text-xs text-muted-foreground">Pendientes</p><p className="mt-1 text-2xl font-semibold text-amber-600">{items.length - readyCount}</p></CardContent></Card>
        <Card className="col-span-2 gap-0 py-4 sm:col-span-1"><CardContent className="px-4"><p className="text-xs text-muted-foreground">Estado</p><p className="mt-1 text-sm font-medium text-foreground">{readyCount === items.length ? "Listo para iniciar" : "Faltan mínimos"}</p></CardContent></Card>
      </div>

      <Card className="py-0 shadow-sm">
        <CardHeader className="border-b px-5 py-4">
          <CardTitle className="text-base">Mínimos de inicio de turno</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => toggle(item.id)}
                className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-muted/20"
              >
                {item.ready ? <CheckCircle2 className="size-5 shrink-0 text-emerald-600" /> : <Circle className="size-5 shrink-0 text-muted-foreground" />}
                <div className="min-w-0 flex-1">
                  <p className={cn("text-sm font-medium", item.ready ? "text-foreground" : "text-foreground")}>{item.name}</p>
                  <p className="text-xs text-muted-foreground">Mínimo: {item.minimum} · Actual: {item.actual}</p>
                </div>
                {!item.ready ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-100 px-2 py-1 text-[11px] font-medium text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
                    <AlertTriangle className="size-3" /> Falta
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 rounded-full bg-emerald-100 px-2 py-1 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">OK</span>
                )}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

