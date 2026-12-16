"use client";

import { useState } from "react";
import { Clock, ChefHat, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Recipe = {
  id: string;
  name: string;
  version: string;
  tiempo: string;
  rendimiento: string;
  ingredientes: { nombre: string; cantidad: string }[];
  procedimiento: string[];
};

const RECIPES: Recipe[] = [
  {
    id: "r1",
    name: "Pizza Cheese 33 cm",
    version: "Versión 03",
    tiempo: "2 minutos",
    rendimiento: "1 unidad",
    ingredientes: [
      { nombre: "Masa de pizza", cantidad: "250 g" },
      { nombre: "Salsa de tomate", cantidad: "120 g" },
      { nombre: "Queso", cantidad: "60 g" },
    ],
    procedimiento: [
      "Pesar y extender la masa.",
      "Distribuir la salsa uniformemente.",
      "Pesar y añadir el queso.",
      "Hornear según el procedimiento establecido.",
      "Verificar la presentación antes de entregar.",
    ],
  },
  {
    id: "r2",
    name: "Corn Dog clásico",
    version: "Versión 01",
    tiempo: "5 minutos",
    rendimiento: "1 unidad",
    ingredientes: [
      { nombre: "Salchicha", cantidad: "1 ud" },
      { nombre: "Masa de corn dog", cantidad: "120 g" },
      { nombre: "Aceite", cantidad: "500 ml" },
    ],
    procedimiento: [
      "Insertar el palillo en la salchicha.",
      "Cubrir con la masa de forma uniforme.",
      "Freír hasta dorar.",
      "Escurrir y servir.",
    ],
  },
  {
    id: "r3",
    name: "Papas con queso",
    version: "Versión 02",
    tiempo: "6 minutos",
    rendimiento: "1 porción",
    ingredientes: [
      { nombre: "Papas prefritas", cantidad: "200 g" },
      { nombre: "Queso cheddar", cantidad: "50 g" },
      { nombre: "Sal", cantidad: "2 g" },
    ],
    procedimiento: [
      "Freír las papas hasta dorar.",
      "Escurrir y salar.",
      "Añadir el queso y servir caliente.",
    ],
  },
];

export function RecetarioView({ contextLabel = "Cocina" }: { contextLabel?: string }) {
  const [selected, setSelected] = useState<Recipe>(RECIPES[0]);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{contextLabel}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">Recetario</h1>
        <p className="mt-1 text-sm text-muted-foreground">Fichas técnicas y procedimientos de preparación.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
          {RECIPES.map((r) => {
            const active = r.id === selected.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelected(r)}
                className={cn(
                  "flex min-w-[220px] items-center gap-3 rounded-xl border p-3 text-left transition-colors lg:min-w-0 lg:w-full",
                  active ? "border-orange-300 bg-orange-50 dark:border-orange-900/60 dark:bg-orange-950/20" : "bg-background hover:bg-muted/30",
                )}
              >
                <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-lg", active ? "bg-orange-500 text-white" : "bg-muted text-muted-foreground")}>
                  <BookOpen className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.version}</p>
                </div>
              </button>
            );
          })}
        </div>

        <Card className="py-0 shadow-sm">
          <CardHeader className="space-y-3 border-b px-5 py-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Ficha técnica</p>
                <CardTitle className="mt-1 text-xl">{selected.name}</CardTitle>
                <p className="mt-1 text-sm text-muted-foreground">{selected.version}</p>
              </div>
              <div className="inline-flex max-w-full flex-wrap items-center gap-2 self-start rounded-full bg-muted px-3 py-1.5 text-xs text-foreground sm:text-sm">
                <Clock className="size-4 shrink-0 text-muted-foreground" />
                <span>Tiempo objetivo:</span>
                <span className="font-medium">{selected.tiempo}</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 px-5 py-5">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Ingredientes</h2>
              <div className="mt-3 overflow-hidden rounded-lg border">
                <div className="grid grid-cols-[1fr_auto] bg-muted/40 px-3 py-2 text-xs font-medium text-muted-foreground">
                  <span>Ingrediente</span>
                  <span>Cantidad</span>
                </div>
                {selected.ingredientes.map((ing, i) => (
                  <div key={i} className="grid grid-cols-[1fr_auto] gap-4 border-t px-3 py-2.5 text-sm">
                    <span className="text-foreground">{ing.nombre}</span>
                    <span className="font-medium text-foreground">{ing.cantidad}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-foreground">Procedimiento</h2>
              <ol className="mt-3 space-y-3">
                {selected.procedimiento.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-semibold text-orange-700 dark:bg-orange-950/40 dark:text-orange-300">
                      {i + 1}
                    </span>
                    <span className="pt-0.5 text-muted-foreground">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-lg bg-muted/40 px-4 py-3 text-sm">
              <span className="text-muted-foreground">Rendimiento: </span>
              <span className="font-medium text-foreground">{selected.rendimiento}</span>
            </div>

            <p className="text-xs text-muted-foreground">
              Receta ilustrativa (mock). No corresponde necesariamente a la receta oficial del negocio.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

