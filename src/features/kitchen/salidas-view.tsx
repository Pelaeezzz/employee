"use client";

import { useState } from "react";
import { Camera, PackageMinus, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Salida = {
  id: string;
  producto: string;
  cantidad: string;
  motivo: string;
  foto?: string;
  hora: string;
};

const INITIAL: Salida[] = [
  { id: "s1", producto: "Queso", cantidad: "200 g", motivo: "Se dañó por temperatura", hora: "10:15 AM" },
];

export function SalidasView({ contextLabel = "Cocina" }: { contextLabel?: string }) {
  const [salidas, setSalidas] = useState<Salida[]>(INITIAL);
  const [producto, setProducto] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [motivo, setMotivo] = useState("");
  const [foto, setFoto] = useState<string | undefined>();

  function onPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setFoto(url);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!producto.trim() || !cantidad.trim() || !motivo.trim()) return;
    const now = new Date();
    setSalidas((prev) => [
      {
        id: crypto.randomUUID(),
        producto: producto.trim(),
        cantidad: cantidad.trim(),
        motivo: motivo.trim(),
        foto,
        hora: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
      ...prev,
    ]);
    setProducto("");
    setCantidad("");
    setMotivo("");
    setFoto(undefined);
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{contextLabel}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">Salidas de producto</h1>
        <p className="mt-1 text-sm text-muted-foreground">Registra mermas o salidas con foto y motivo.</p>
      </div>

      <Card className="py-5 shadow-sm">
        <CardHeader className="px-5 pb-0">
          <CardTitle className="text-base">Registrar salida</CardTitle>
        </CardHeader>
        <CardContent className="px-5">
          <form onSubmit={submit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="producto">Producto</Label>
                <Input id="producto" value={producto} onChange={(e) => setProducto(e.target.value)} placeholder="Ej: Queso" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cantidad">Cantidad</Label>
                <Input id="cantidad" value={cantidad} onChange={(e) => setCantidad(e.target.value)} placeholder="Ej: 200 g" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="motivo">Motivo</Label>
              <Input id="motivo" value={motivo} onChange={(e) => setMotivo(e.target.value)} placeholder="¿Por qué salió el producto?" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="foto">Foto (cámara)</Label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <label className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-medium hover:bg-muted sm:w-auto">
                  <Camera className="size-4" />
                  Tomar / subir foto
                  <input id="foto" type="file" accept="image/*" capture="environment" className="hidden" onChange={onPhoto} />
                </label>
                {foto ? <span className="text-xs text-emerald-600 dark:text-emerald-400">Foto adjunta</span> : <span className="text-xs text-muted-foreground">Opcional pero recomendado</span>}
              </div>
              {foto ? <img src={foto} alt="Evidencia de salida" className="mt-2 h-36 w-full max-w-xs rounded-lg border object-cover" /> : null}
            </div>
            <Button type="submit" className="w-full gap-2 sm:w-auto">
              <Plus className="size-4" />
              Registrar salida
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">Salidas registradas</h2>
        {salidas.length === 0 ? (
          <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">No hay salidas registradas.</div>
        ) : (
          <div className="grid gap-3">
            {salidas.map((s) => (
              <Card key={s.id} className="py-4">
                <CardContent className="px-4">
                  <div className="flex gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600 dark:bg-orange-950/40 dark:text-orange-300">
                      <PackageMinus className="size-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-medium text-foreground">{s.producto}</p>
                          <p className="text-xs text-muted-foreground">{s.cantidad} · {s.hora}</p>
                        </div>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground"><span className="font-medium text-foreground">Motivo:</span> {s.motivo}</p>
                      {s.foto ? <img src={s.foto} alt="Foto salida" className="mt-3 h-28 w-full max-w-[180px] rounded-lg border object-cover" /> : null}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

