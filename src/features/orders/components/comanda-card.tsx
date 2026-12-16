"use client";

import { Clock, MessageSquare, Play, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type ComandaStatus = "pendiente" | "en_preparacion";

export type ComandaItem = {
  name: string;
  quantity: number;
};

export type Comanda = {
  id: string;
  mesa: string;
  numero: string;
  horaEntrada: string; // display
  entradaAt: number;
  inicioAt?: number;
  status: ComandaStatus;
  nota?: string;
  items: ComandaItem[];
};

const statusMap: Record<ComandaStatus, { label: string; className: string }> = {
  pendiente: {
    label: "Pendiente",
    className: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  },
  en_preparacion: {
    label: "En preparación",
    className: "bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300",
  },
};

function fmtTime(ts?: number) {
  if (!ts) return null;
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function ComandaCard({
  comanda,
  onStart,
  onFinish,
}: {
  comanda: Comanda;
  onStart: (id: string) => void;
  onFinish: (id: string) => void;
}) {
  const status = statusMap[comanda.status];
  const inicio = fmtTime(comanda.inicioAt);

  return (
    <Card className="gap-0 overflow-hidden py-0 shadow-sm">
      <CardHeader className="space-y-3 px-4 py-4">
        <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3">
          <div className="min-w-0">
            <p className="text-lg font-semibold text-foreground">{comanda.mesa}</p>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <span className="font-medium text-foreground/80">Comanda {comanda.numero}</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3.5" />
                {comanda.horaEntrada}
              </span>
              {inicio ? <span className="text-sky-700 dark:text-sky-300">Inicio: {inicio}</span> : null}
            </div>
          </div>
          <span className={cn("inline-flex shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold", status.className)}>
            {status.label}
          </span>
        </div>

        {comanda.nota ? (
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 dark:border-amber-900/50 dark:bg-amber-950/20">
            <p className="mb-1 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-amber-800 uppercase dark:text-amber-300">
              <MessageSquare className="size-3.5" />
              Notas del dependiente
            </p>
            <p className="text-sm text-amber-900 dark:text-amber-100">{comanda.nota}</p>
          </div>
        ) : null}
      </CardHeader>

      <CardContent className="space-y-4 px-4 py-4">
        <ul className="space-y-2">
          {comanda.items.map((item, idx) => (
            <li key={idx} className="flex items-center justify-between gap-3 text-sm">
              <span className="text-foreground">{item.name}</span>
              <span className="shrink-0 rounded-md bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground">
                x{item.quantity}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-2 sm:flex-row">
          {comanda.status === "pendiente" ? (
            <Button className="w-full gap-2" variant="outline" onClick={() => onStart(comanda.id)}>
              <Play className="size-4" />
              Iniciar preparación
            </Button>
          ) : null}
          <Button className="w-full gap-2" onClick={() => onFinish(comanda.id)}>
            <CheckCircle2 className="size-4" />
            Finalizar preparación
          </Button>
        </div>
        {comanda.status === "pendiente" ? (
          <p className="text-[11px] text-muted-foreground">
            Puedes finalizar sin iniciar (hora punta). Se registrará el tiempo disponible.
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
