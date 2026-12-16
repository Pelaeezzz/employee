"use client";

import { useMemo, useState } from "react";
import { Wifi, Clock3, CheckCircle2 } from "lucide-react";
import { ComandaCard, type Comanda, type ComandaStatus } from "./comanda-card";

type CompletedComanda = {
  id: string;
  numero: string;
  mesa: string;
  entradaAt: number;
  inicioAt?: number;
  finAt: number;
};

function makeInitial(): Comanda[] {
  const now = Date.now();
  return [
    {
      id: "c-0048",
      mesa: "Mesa 05",
      numero: "#0048",
      horaEntrada: "12:35 PM",
      entradaAt: now - 1000 * 60 * 12,
      status: "pendiente",
      nota: "El cliente no desea mostaza.",
      items: [
        { name: "Corn Dog clásico", quantity: 1 },
        { name: "Papas con queso", quantity: 1 },
      ],
    },
    {
      id: "c-0047",
      mesa: "Mesa 02",
      numero: "#0047",
      horaEntrada: "12:29 PM",
      entradaAt: now - 1000 * 60 * 18,
      inicioAt: now - 1000 * 60 * 10,
      status: "en_preparacion",
      nota: "Sin cebolla en la hamburguesa.",
      items: [
        { name: "Hamburguesa clásica", quantity: 2 },
        { name: "Papas fritas", quantity: 1 },
      ],
    },
    {
      id: "c-0046",
      mesa: "Mesa 08",
      numero: "#0046",
      horaEntrada: "12:20 PM",
      entradaAt: now - 1000 * 60 * 25,
      status: "pendiente",
      items: [
        { name: "Pizza Cheese 33 cm", quantity: 1 },
        { name: "Refresco", quantity: 2 },
      ],
    },
  ];
}

function storageKeyFor(contextLabel: string) {
  return `completed_comandas_${contextLabel.toLowerCase()}`;
}

function loadCompleted(storageKey: string): CompletedComanda[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? (JSON.parse(raw) as CompletedComanda[]) : [];
  } catch {
    return [];
  }
}

function saveCompleted(storageKey: string, items: CompletedComanda[]) {
  localStorage.setItem(storageKey, JSON.stringify(items));
}

function avgMinutes(items: CompletedComanda[]) {
  if (items.length === 0) return 0;
  const total = items.reduce((acc, c) => acc + Math.max(0, c.finAt - c.entradaAt), 0);
  return Math.round(total / items.length / 60000);
}

export function ComandasView({ contextLabel = "Cocina" }: { contextLabel?: string }) {
  const sk = storageKeyFor(contextLabel);
  const [comandas, setComandas] = useState<Comanda[]>(() => makeInitial());
  const [completed, setCompleted] = useState<CompletedComanda[]>(() => (typeof window === "undefined" ? [] : loadCompleted(sk)));
  const [filter, setFilter] = useState<"todas" | ComandaStatus>("todas");

  function start(id: string) {
    setComandas((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "en_preparacion", inicioAt: c.inicioAt ?? Date.now() } : c)),
    );
  }

  function finish(id: string) {
    setComandas((prev) => {
      const target = prev.find((c) => c.id === id);
      if (target) {
        const nextCompleted: CompletedComanda = {
          id: target.id,
          numero: target.numero,
          mesa: target.mesa,
          entradaAt: target.entradaAt,
          inicioAt: target.inicioAt,
          finAt: Date.now(),
        };
        setCompleted((old) => {
          const merged = [nextCompleted, ...old.filter((x) => x.id !== id)];
          saveCompleted(sk, merged);
          return merged;
        });
      }
      return prev.filter((c) => c.id !== id); // se quita de la lista al finalizar
    });
  }

  const visible = comandas.filter((c) => (filter === "todas" ? true : c.status === filter));
  const pendientes = comandas.filter((c) => c.status === "pendiente").length;
  const avg = useMemo(() => avgMinutes(completed), [completed]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{contextLabel}</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">Comandas {contextLabel.toLowerCase() === "cocina" ? "de cocina" : "de barra"}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Pedidos recibidos en tiempo real.</p>
        </div>
        <div className="inline-flex items-center gap-2 self-start rounded-full border bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300">
          <Wifi className="size-3.5" />
          En línea
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border bg-background p-3">
          <p className="text-xs text-muted-foreground">Activas</p>
          <p className="mt-1 text-xl font-semibold text-foreground">{comandas.length}</p>
        </div>
        <div className="rounded-xl border bg-background p-3">
          <p className="text-xs text-muted-foreground">Finalizadas</p>
          <p className="mt-1 flex items-center gap-1.5 text-xl font-semibold text-foreground">
            <CheckCircle2 className="size-4 text-emerald-600" /> {completed.length}
          </p>
        </div>
        <div className="col-span-2 rounded-xl border bg-background p-3 sm:col-span-1">
          <p className="text-xs text-muted-foreground">Tiempo promedio</p>
          <p className="mt-1 flex items-center gap-1.5 text-xl font-semibold text-foreground">
            <Clock3 className="size-4 text-muted-foreground" /> {avg > 0 ? `${avg} min` : "—"}
          </p>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {[
          { key: "todas" as const, label: "Todas" },
          { key: "pendiente" as const, label: "Pendientes" },
          { key: "en_preparacion" as const, label: "En preparación" },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setFilter(t.key)}
            className={`inline-flex shrink-0 items-center rounded-full border px-3 py-2 text-sm font-medium transition-colors ${
              filter === t.key
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
            {t.key === "pendiente" && pendientes > 0 ? (
              <span
                className={`ml-2 inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${
                  filter === t.key
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
                }`}
              >
                {pendientes}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {visible.length === 0 ? (
          <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground lg:col-span-2">
            No hay comandas en esta categoría.
          </div>
        ) : (
          visible.map((c) => <ComandaCard key={c.id} comanda={c} onStart={start} onFinish={finish} />)
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        Al finalizar una comanda se registra hora de entrada, inicio y fin para calcular el tiempo promedio.
      </p>
    </div>
  );
}
