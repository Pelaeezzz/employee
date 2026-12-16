"use client";

import { useMemo, useState } from "react";
import { Calculator, Save } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Recipe = {
  id: string;
  name: string;
  yield: number;
  yieldUnit: string;
  ingredients: { name: string; qtyPerUnit: number; unit: string }[];
};

const RECIPES: Recipe[] = [
  {
    id: "r1",
    name: "Masa de pizza",
    yield: 1,
    yieldUnit: "unidad",
    ingredients: [
      { name: "Harina", qtyPerUnit: 250, unit: "g" },
      { name: "Salsa de tomate", qtyPerUnit: 120, unit: "g" },
      { name: "Queso", qtyPerUnit: 1000, unit: "g" }, // example to match audio
      { name: "Aceite", qtyPerUnit: 20, unit: "ml" },
    ],
  },
  {
    id: "r2",
    name: "Salsa de tomate",
    yield: 1,
    yieldUnit: "litro",
    ingredients: [
      { name: "Tomate", qtyPerUnit: 800, unit: "g" },
      { name: "Aceite", qtyPerUnit: 30, unit: "ml" },
      { name: "Sal", qtyPerUnit: 10, unit: "g" },
    ],
  },
];

type RecordItem = {
  id: string;
  recipeName: string;
  quantity: number;
  at: string;
  lines: { name: string; theoretical: number; real: number; unit: string; diff: number; justification?: string }[];
};

export function ElaboracionesView({ contextLabel = "Cocina" }: { contextLabel?: string }) {
  const [recipeId, setRecipeId] = useState(RECIPES[0].id);
  const [quantity, setQuantity] = useState(1);
  const [real, setReal] = useState<Record<string, string>>({});
  const [justifications, setJustifications] = useState<Record<string, string>>({});
  const [records, setRecords] = useState<RecordItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const recipe = RECIPES.find((r) => r.id === recipeId) ?? RECIPES[0];

  const lines = useMemo(() => {
    return recipe.ingredients.map((ing) => {
      const theoretical = ing.qtyPerUnit * quantity;
      const realVal = real[ing.name] === undefined || real[ing.name] === "" ? theoretical : Number(real[ing.name]);
      const diff = +(realVal - theoretical).toFixed(2);
      return { name: ing.name, theoretical, real: realVal, unit: ing.unit, diff };
    });
  }, [recipe, quantity, real]);

  function save() {
    setError(null);
    for (const line of lines) {
      if (line.diff !== 0 && !(justifications[line.name] ?? "").trim()) {
        setError(`Justifica la diferencia de "${line.name}" (${line.diff > 0 ? "+" : ""}${line.diff} ${line.unit}).`);
        return;
      }
    }
    const rec: RecordItem = {
      id: crypto.randomUUID(),
      recipeName: recipe.name,
      quantity,
      at: new Date().toLocaleString(),
      lines: lines.map((l) => ({ ...l, justification: (justifications[l.name] ?? "").trim() || undefined })),
    };
    setRecords((prev) => [rec, ...prev]);
    setReal({});
    setJustifications({});
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{contextLabel}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">Elaboraciones</h1>
        <p className="mt-1 text-sm text-muted-foreground">Registra producción y compara consumo teórico vs real.</p>
      </div>

      <Card className="py-5 shadow-sm">
        <CardHeader className="px-5 pb-0">
          <CardTitle className="text-base flex items-center gap-2"><Calculator className="size-4" /> Registrar elaboración</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 px-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="recipe">Receta / producto</Label>
              <select id="recipe" value={recipeId} onChange={(e) => setRecipeId(e.target.value)} className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm">
                {RECIPES.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="qty">Cantidad a elaborar</Label>
              <Input id="qty" type="number" min={1} value={quantity} onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))} />
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground">Consumo de ingredientes (teórico vs real)</p>
            {lines.map((line) => (
              <div key={line.name} className="rounded-lg border p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium text-foreground">{line.name}</p>
                  <p className="text-xs text-muted-foreground">Teórico: <span className="font-medium text-foreground">{line.theoretical} {line.unit}</span></p>
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor={`real-${line.name}`}>Consumo real ({line.unit})</Label>
                    <Input id={`real-${line.name}`} type="number" step="any" value={real[line.name] ?? String(line.theoretical)} onChange={(e) => setReal((p) => ({ ...p, [line.name]: e.target.value }))} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Diferencia</Label>
                    <div className={`flex h-9 items-center rounded-md border px-3 text-sm font-medium ${line.diff === 0 ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-300" : "bg-amber-50 text-amber-800 dark:bg-amber-950/20 dark:text-amber-300"}`}>
                      {line.diff > 0 ? "+" : ""}{line.diff} {line.unit}
                    </div>
                  </div>
                </div>
                {line.diff !== 0 ? (
                  <div className="mt-3 space-y-1.5">
                    <Label htmlFor={`just-${line.name}`}>Justificación de diferencia *</Label>
                    <Input id={`just-${line.name}`} value={justifications[line.name] ?? ""} onChange={(e) => setJustifications((p) => ({ ...p, [line.name]: e.target.value }))} placeholder="Ej: se derramó / merma / ajuste de porción" />
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          {error ? <p className="rounded-md border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive">{error}</p> : null}

          <Button onClick={save} className="w-full gap-2 sm:w-auto">
            <Save className="size-4" />
            Guardar elaboración
          </Button>
        </CardContent>
      </Card>

      {records.length > 0 ? (
        <div className="space-y-3">
          <h2 className="text-base font-semibold text-foreground">Registros recientes</h2>
          {records.map((r) => (
            <Card key={r.id} className="py-4">
              <CardContent className="px-4">
                <p className="text-sm font-medium text-foreground">{r.recipeName} <span className="text-muted-foreground">x{r.quantity}</span></p>
                <p className="mt-1 text-xs text-muted-foreground">{r.at}</p>
                <div className="mt-3 space-y-2">
                  {r.lines.map((l) => (
                    <div key={l.name} className="flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="text-muted-foreground">{l.name}</span>
                      <span className={l.diff === 0 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-700 dark:text-amber-300"}>
                        {l.real} {l.unit} ({l.diff > 0 ? "+" : ""}{l.diff})
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : null}
    </div>
  );
}

