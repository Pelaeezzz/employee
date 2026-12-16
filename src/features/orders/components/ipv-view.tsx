"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Calculator } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Row = {
  producto: string;
  inicio: number;
  entrada: number;
  consumoTeorico: number;
  unit: string;
};

const INITIAL: Row[] = [
  { producto: "Queso", inicio: 1200, entrada: 1200, consumoTeorico: 1200, unit: "g" },
  { producto: "Masa de pizza", inicio: 3000, entrada: 2000, consumoTeorico: 2500, unit: "g" },
  { producto: "Salsa de tomate", inicio: 1500, entrada: 1000, consumoTeorico: 1200, unit: "g" },
  { producto: "Salchicha", inicio: 20, entrada: 30, consumoTeorico: 24, unit: "ud" },
];

export function IpvView({ contextLabel = "Cocina" }: { contextLabel?: string }) {
  const [rows] = useState(INITIAL);
  const [counts, setCounts] = useState<Record<string, string>>({
    Queso: "1000",
    "Masa de pizza": "2500",
    "Salsa de tomate": "1180",
    Salchicha: "26",
  });

  const computed = useMemo(() => {
    return rows.map((r) => {
      const disponible = r.inicio + r.entrada;
      const finalReal = counts[r.producto] === "" ? disponible : Number(counts[r.producto] ?? disponible);
      const consumoReal = Math.max(0, disponible - finalReal);
      const diferencia = consumoReal - r.consumoTeorico;
      const variacion = r.consumoTeorico === 0 ? 0 : (diferencia / r.consumoTeorico) * 100;
      const estado = Math.abs(variacion) > 5 ? "alerta" : "ok";
      return { ...r, disponible, finalReal, consumoReal, diferencia, variacion, estado } as const;
    });
  }, [rows, counts]);

  const alertas = computed.filter((c) => c.estado === "alerta").length;

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{contextLabel}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">IPV / Inventario</h1>
        <p className="mt-1 text-sm text-muted-foreground">Conteo de productos y variación de consumo (IPV).</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="gap-0 py-4"><CardContent className="px-4"><p className="text-sm text-muted-foreground">Productos controlados</p><p className="mt-1 text-2xl font-semibold text-foreground">{computed.length}</p></CardContent></Card>
        <Card className="gap-0 py-4"><CardContent className="px-4"><p className="text-sm text-muted-foreground">En rango</p><p className="mt-1 text-2xl font-semibold text-emerald-600 dark:text-emerald-400">{computed.length - alertas}</p></CardContent></Card>
        <Card className="gap-0 py-4"><CardContent className="px-4"><p className="text-sm text-muted-foreground">Con variación</p><p className="mt-1 text-2xl font-semibold text-amber-600 dark:text-amber-400">{alertas}</p></CardContent></Card>
      </div>

      <Card className="py-0 shadow-sm">
        <CardHeader className="border-b px-5 py-4">
          <CardTitle className="text-base flex items-center gap-2"><Calculator className="size-4" /> Conteo y variación de consumo</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y md:hidden">
            {computed.map((row) => (
              <div key={row.producto} className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-foreground">{row.producto}</p>
                  <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium", row.estado === "ok" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300" : "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300")}>
                    {row.estado === "ok" ? <CheckCircle2 className="size-3.5" /> : <AlertTriangle className="size-3.5" />}
                    {row.estado === "ok" ? "OK" : `${row.variacion.toFixed(2)}%`}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div><p className="text-xs text-muted-foreground">Inicio</p><p className="font-medium">{row.inicio} {row.unit}</p></div>
                  <div><p className="text-xs text-muted-foreground">Entrada</p><p className="font-medium">{row.entrada} {row.unit}</p></div>
                  <div><p className="text-xs text-muted-foreground">Disponible</p><p className="font-medium">{row.disponible} {row.unit}</p></div>
                  <div><p className="text-xs text-muted-foreground">Teórico</p><p className="font-medium">{row.consumoTeorico} {row.unit}</p></div>
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs text-muted-foreground">Conteo final real ({row.unit})</p>
                  <Input type="number" value={counts[row.producto] ?? ""} onChange={(e) => setCounts((p) => ({ ...p, [row.producto]: e.target.value }))} />
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div><p className="text-xs text-muted-foreground">Consumo real</p><p className="font-medium">{row.consumoReal} {row.unit}</p></div>
                  <div><p className="text-xs text-muted-foreground">Diferencia</p><p className={cn("font-medium", row.estado === "alerta" && "text-amber-700 dark:text-amber-300")}>{row.diferencia > 0 ? "+" : ""}{row.diferencia} {row.unit}</p></div>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[920px] text-sm">
              <thead>
                <tr className="border-b bg-muted/40 text-left text-xs text-muted-foreground">
                  <th className="px-4 py-3 font-medium">Producto</th>
                  <th className="px-4 py-3 font-medium">Inicio</th>
                  <th className="px-4 py-3 font-medium">Entrada</th>
                  <th className="px-4 py-3 font-medium">Disponible</th>
                  <th className="px-4 py-3 font-medium">Conteo final</th>
                  <th className="px-4 py-3 font-medium">Consumo real</th>
                  <th className="px-4 py-3 font-medium">Teórico</th>
                  <th className="px-4 py-3 font-medium">Diferencia</th>
                  <th className="px-4 py-3 font-medium">Variación</th>
                </tr>
              </thead>
              <tbody>
                {computed.map((row) => (
                  <tr key={row.producto} className="border-b last:border-0">
                    <td className="px-4 py-3 font-medium text-foreground">{row.producto}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.inicio} {row.unit}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.entrada} {row.unit}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.disponible} {row.unit}</td>
                    <td className="px-4 py-3">
                      <Input className="h-8 w-28" type="number" value={counts[row.producto] ?? ""} onChange={(e) => setCounts((p) => ({ ...p, [row.producto]: e.target.value }))} />
                    </td>
                    <td className="px-4 py-3 text-foreground">{row.consumoReal} {row.unit}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.consumoTeorico} {row.unit}</td>
                    <td className={cn("px-4 py-3 font-medium", row.estado === "alerta" ? "text-amber-700 dark:text-amber-300" : "text-foreground")}>{row.diferencia > 0 ? "+" : ""}{row.diferencia} {row.unit}</td>
                    <td className="px-4 py-3">
                      <span className={cn("inline-flex rounded-full px-2 py-0.5 text-xs font-medium", row.estado === "ok" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300" : "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300")}>
                        {row.variacion.toFixed(2)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground">Módulo IPV: pensado para negocios donde el cocinero/empleado realiza el conteo. Se puede activar/desactivar por configuración (pendiente de backend/config real).</p>
    </div>
  );
}

