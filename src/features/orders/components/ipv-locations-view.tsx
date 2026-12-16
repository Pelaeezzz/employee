"use client";

import { useMemo, useState } from "react";
import { Store, Warehouse, Plus, Boxes } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Location = { id: string; name: string; kind: "tienda" | "almacen" | "otro" };
type Row = { producto: string; inicio: number; entrada: number; salida: number; unit: string };

const INITIAL_LOCATIONS: Location[] = [
  { id: "tienda", name: "Tienda (Punto de venta)", kind: "tienda" },
  { id: "almacen", name: "Almacén", kind: "almacen" },
];

const INITIAL_STOCK: Record<string, Row[]> = {
  tienda: [
    { producto: "Refresco", inicio: 20, entrada: 40, salida: 15, unit: "ud" },
    { producto: "Harina", inicio: 5, entrada: 10, salida: 4, unit: "kg" },
    { producto: "Aceite", inicio: 3, entrada: 6, salida: 2, unit: "L" },
  ],
  almacen: [
    { producto: "Refresco", inicio: 60, entrada: 0, salida: 20, unit: "ud" },
    { producto: "Harina", inicio: 20, entrada: 0, salida: 10, unit: "kg" },
    { producto: "Aceite", inicio: 10, entrada: 0, salida: 3, unit: "L" },
  ],
};

export function IpvLocationsView({ contextLabel = "Inventario" }: { contextLabel?: string }) {
  const [locations, setLocations] = useState<Location[]>(INITIAL_LOCATIONS);
  const [stock, setStock] = useState<Record<string, Row[]>>(INITIAL_STOCK);
  const [selected, setSelected] = useState<string>("tienda");
  const [newLocation, setNewLocation] = useState("");

  const current = stock[selected] ?? [];

  const totals = useMemo(() => {
    return current.map((r) => {
      const final = r.inicio + r.entrada - r.salida;
      return { ...r, final, stock: final };
    });
  }, [current]);

  function addLocation() {
    const name = newLocation.trim();
    if (!name) return;
    const id = name.toLowerCase().replace(/\s+/g, "-") + "-" + Math.random().toString(36).slice(2, 6);
    const loc: Location = { id, name, kind: "otro" };
    setLocations((prev) => [...prev, loc]);
    setStock((prev) => ({ ...prev, [id]: current.map((r) => ({ ...r, inicio: 0, entrada: 0, salida: 0 })) }));
    setSelected(id);
    setNewLocation("");
  }

  function updateRow(producto: string, field: "inicio" | "entrada" | "salida", value: number) {
    setStock((prev) => ({
      ...prev,
      [selected]: (prev[selected] ?? []).map((r) => (r.producto === producto ? { ...r, [field]: value } : r)),
    }));
  }

  const selectedLoc = locations.find((l) => l.id === selected);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{contextLabel}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">IPV por lugares</h1>
        <p className="mt-1 text-sm text-muted-foreground">Cada lugar tiene su propio inicio, entrada, salida, final y stock.</p>
      </div>

      <div className="grid gap-4 xl:grid-cols-[280px_1fr]">
        <Card className="py-0 shadow-sm">
          <CardHeader className="border-b px-4 py-4">
            <CardTitle className="text-base">Lugares de almacenamiento</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 p-4">
            <div className="space-y-2">
              {locations.map((loc) => {
                const Icon = loc.kind === "almacen" ? Warehouse : loc.kind === "tienda" ? Store : Boxes;
                const active = loc.id === selected;
                return (
                  <button key={loc.id} type="button" onClick={() => setSelected(loc.id)} className={cn("flex w-full items-center gap-3 rounded-lg border px-3 py-3 text-left transition-colors", active ? "border-primary bg-primary/5" : "hover:bg-muted/30")}>
                    <Icon className="size-4 shrink-0 text-muted-foreground" />
                    <span className="min-w-0 flex-1 text-sm font-medium text-foreground">{loc.name}</span>
                  </button>
                );
              })}
            </div>
            <div className="border-t pt-3 space-y-2">
              <p className="text-xs font-medium text-muted-foreground">Agregar lugar</p>
              <div className="flex gap-2">
                <Input value={newLocation} onChange={(e) => setNewLocation(e.target.value)} placeholder="Ej: Almacén 2" />
                <Button type="button" variant="outline" size="icon" onClick={addLocation} aria-label="Agregar lugar">
                  <Plus className="size-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="py-0 shadow-sm">
          <CardHeader className="border-b px-5 py-4">
            <CardTitle className="text-base">{selectedLoc?.name ?? "Lugar"}</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">Control de inicio, entradas, salidas, final y stock.</p>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y md:hidden">
              {totals.map((r) => (
                <div key={r.producto} className="space-y-3 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-foreground">{r.producto}</p>
                    <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-foreground">Stock: {r.stock} {r.unit}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="space-y-1 text-xs text-muted-foreground"><span>Inicio</span><Input type="number" value={r.inicio} onChange={(e) => updateRow(r.producto, "inicio", Number(e.target.value) || 0)} /></label>
                    <label className="space-y-1 text-xs text-muted-foreground"><span>Entrada</span><Input type="number" value={r.entrada} onChange={(e) => updateRow(r.producto, "entrada", Number(e.target.value) || 0)} /></label>
                    <label className="space-y-1 text-xs text-muted-foreground"><span>Salida</span><Input type="number" value={r.salida} onChange={(e) => updateRow(r.producto, "salida", Number(e.target.value) || 0)} /></label>
                    <div className="space-y-1 text-xs text-muted-foreground"><span>Final</span><div className="flex h-9 items-center rounded-md border bg-muted/30 px-3 text-sm font-medium text-foreground">{r.final} {r.unit}</div></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[720px] text-sm">
                <thead>
                  <tr className="border-b bg-muted/40 text-left text-xs text-muted-foreground">
                    <th className="px-4 py-3 font-medium">Producto</th>
                    <th className="px-4 py-3 font-medium">Inicio</th>
                    <th className="px-4 py-3 font-medium">Entrada</th>
                    <th className="px-4 py-3 font-medium">Salida</th>
                    <th className="px-4 py-3 font-medium">Final / Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {totals.map((r) => (
                    <tr key={r.producto} className="border-b last:border-0">
                      <td className="px-4 py-3 font-medium text-foreground">{r.producto} <span className="text-muted-foreground font-normal">({r.unit})</span></td>
                      <td className="px-4 py-3"><Input className="h-8 w-24" type="number" value={r.inicio} onChange={(e) => updateRow(r.producto, "inicio", Number(e.target.value) || 0)} /></td>
                      <td className="px-4 py-3"><Input className="h-8 w-24" type="number" value={r.entrada} onChange={(e) => updateRow(r.producto, "entrada", Number(e.target.value) || 0)} /></td>
                      <td className="px-4 py-3"><Input className="h-8 w-24" type="number" value={r.salida} onChange={(e) => updateRow(r.producto, "salida", Number(e.target.value) || 0)} /></td>
                      <td className="px-4 py-3 font-semibold text-foreground">{r.final} {r.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      <p className="text-xs text-muted-foreground">Las entregas registradas por el mensajero deben entrar como entrada en el IPV del lugar seleccionado (tienda o almacén). Integración real pendiente de backend.</p>
    </div>
  );
}
