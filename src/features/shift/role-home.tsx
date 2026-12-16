"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Clock,
  ClipboardList,
  BookOpen,
  ClipboardCheck,
  TrendingUp,
  Wallet,
  ArrowRight,
  LogOut,
  PlayCircle,
  PackageMinus,
  CookingPot,
  ListChecks,
  Boxes,
  ChefHat,
  Coffee,
  Store,
  Bike,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { loadShift, saveShift, isLate, formatTime, type ShiftState } from "./shift-store";
import type { Role } from "@/types/role";

type Props = { role: Role; name: string };

const roleMeta: Record<Role, { label: string; station: string; icon: any; color: string; scheduled: string }> = {
  cocinero: { label: "Cocina", station: "Estación 01", icon: ChefHat, color: "bg-orange-500", scheduled: "09:00" },
  barista: { label: "Barra", station: "Barra principal", icon: Coffee, color: "bg-amber-500", scheduled: "08:00" },
  dependiente: { label: "Dependiente", station: "Mostrador", icon: Store, color: "bg-emerald-500", scheduled: "08:00" },
  mensajero: { label: "Reparto", station: "Base de entregas", icon: Bike, color: "bg-sky-500", scheduled: "09:00" },
};

function modulesFor(role: Role) {
  const base = `/${role}`;
  if (role === "mensajero") {
    return [
      { href: `${base}/compras`, label: "Compras", icon: Wallet, desc: "Fondo, lista de compras y facturas" },
      { href: `${base}/entregas`, label: "Entregas", icon: ClipboardList, desc: "Entregar mercancía al local" },
      { href: `${base}/tareas-ipv`, label: "IPV / Inventario", icon: Boxes, desc: "Entradas por lugar (tienda/almacén)" },
      { href: `${base}/tareas`, label: "Tareas", icon: ClipboardCheck, desc: "Tareas del turno" },
      { href: `${base}/desempeno`, label: "Mi desempeño", icon: TrendingUp, desc: "Resumen de turno" },
      { href: `${base}/salario`, label: "Mi salario", icon: Wallet, desc: "Pagos y estimados" },
    ];
  }
  if (role === "dependiente") {
    return [
      { href: `${base}/mesas`, label: "Mesas", icon: ClipboardList, desc: "Abrir mesas y tomar pedidos" },
      { href: `${base}/pedidos`, label: "Pedidos", icon: ListChecks, desc: "Estado de pedidos en mostrador" },
      { href: `${base}/salidas`, label: "Salidas de producto", icon: PackageMinus, desc: "Merma/uso con foto y motivo" },
      { href: `${base}/tareas`, label: "Tareas", icon: ClipboardCheck, desc: "Tareas del turno" },
      { href: `${base}/tareas-ipv`, label: "IPV / Inventario", icon: Boxes, desc: "Conteo y variación" },
      { href: `${base}/desempeno`, label: "Mi desempeño", icon: TrendingUp, desc: "Resumen de turno" },
      { href: `${base}/salario`, label: "Mi salario", icon: Wallet, desc: "Producción y pagos" },
    ];
  }
  // cocinero / barista
  return [
    { href: `${base}/comandas`, label: "Comandas", icon: ClipboardList, desc: "Pedidos en tiempo real" },
    { href: `${base}/salidas`, label: "Salidas de producto", icon: PackageMinus, desc: "Merma/uso con foto y motivo" },
    { href: `${base}/elaboraciones`, label: "Elaboraciones", icon: CookingPot, desc: "Consumo teórico vs real" },
    { href: `${base}/recetario`, label: "Recetario", icon: BookOpen, desc: "Fichas técnicas" },
    { href: `${base}/mise-en-place`, label: "Mise en place", icon: ListChecks, desc: "Mínimos para iniciar turno" },
    { href: `${base}/tareas`, label: "Tareas", icon: ClipboardCheck, desc: "Tareas del turno" },
    { href: `${base}/tareas-ipv`, label: "IPV / Inventario", icon: Boxes, desc: "Conteo y variación" },
    { href: `${base}/desempeno`, label: "Mi desempeño", icon: TrendingUp, desc: "Resumen de turno" },
    { href: `${base}/salario`, label: "Mi salario", icon: Wallet, desc: "Producción y pagos" },
  ];
}

function completedKeyForRole(role: Role) {
  if (role === "cocinero") return "completed_comandas_cocina";
  if (role === "barista") return "completed_comandas_barra";
  if (role === "dependiente") return "completed_comandas_dependiente";
  return "completed_comandas_reparto";
}

function getCompletedCount(role: Role) {
  if (typeof window === "undefined") return 0;
  try {
    const raw = localStorage.getItem(completedKeyForRole(role));
    const arr = raw ? (JSON.parse(raw) as unknown[]) : [];
    return arr.length;
  } catch {
    return 0;
  }
}

export function RoleHome({ role, name }: Props) {
  const router = useRouter();
  const meta = roleMeta[role];
  const Icon = meta.icon;
  const [shift, setShift] = useState<ShiftState | null>(() => (typeof window === "undefined" ? null : loadShift(role)));
  const [notes, setNotes] = useState("");
  const [showClose, setShowClose] = useState(false);
  const [completedCount] = useState<number>(() => (typeof window === "undefined" ? 0 : getCompletedCount(role)));
  const lateInfo = useMemo(() => (shift ? isLate(shift.openedAt, shift.scheduledStart) : null), [shift]);
  const firstName = name.split(" ")[0] ?? name;
  const modules = modulesFor(role);

  function openShift() {
    const next: ShiftState = { openedAt: new Date().toISOString(), scheduledStart: meta.scheduled };
    saveShift(role, next);
    setShift(next);
  }

  function closeShift() {
    if (!shift) return;
    const closed: ShiftState = { ...shift, closedAt: new Date().toISOString(), notes: notes.trim() || undefined, platosElaborados: completedCount };
    saveShift(role, closed);
    router.push(`/${role}/jornada-completada`);
  }

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border bg-background p-5 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <div className={`flex size-12 shrink-0 items-center justify-center rounded-2xl text-white ${meta.color}`}>
              <Icon className="size-6" />
            </div>
            <div>
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Portal del trabajador</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">Buenos días, {firstName}</h1>
              <p className="mt-1 text-sm text-muted-foreground">{meta.label} · {meta.station}</p>
            </div>
          </div>

          {shift ? (
            <div className="flex items-center gap-2 self-start rounded-full border bg-emerald-50 px-3 py-1.5 text-sm text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300">
              <span className="size-2 rounded-full bg-emerald-500" />
              Turno activo
            </div>
          ) : (
            <div className="flex items-center gap-2 self-start rounded-full border bg-muted px-3 py-1.5 text-sm text-muted-foreground">
              <span className="size-2 rounded-full bg-zinc-400" />
              Sin turno abierto
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4" />
            {shift ? `Inicio: ${formatTime(shift.openedAt)} (prog. ${shift.scheduledStart})` : `Turno programado: ${meta.scheduled}`}
          </span>
          {lateInfo ? (
            <span className={lateInfo.late ? "text-amber-600 dark:text-amber-400" : lateInfo.early ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"}>
              {lateInfo.late ? `Llegada tarde (${lateInfo.diffMin} min)` : lateInfo.early ? `Llegada temprana (${Math.abs(lateInfo.diffMin)} min)` : "Llegada a tiempo"}
            </span>
          ) : null}
        </div>

        {!shift ? (
          <div className="mt-4">
            <Button onClick={openShift} className="w-full gap-2 sm:w-auto">
              <PlayCircle className="size-4" />
              Abrir turno
            </Button>
            <p className="mt-2 text-xs text-muted-foreground">Al abrir turno se registra la hora de entrada para control de asistencia.</p>
          </div>
        ) : null}
      </section>

      <section className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
        <Card className="gap-0 py-4">
          <CardHeader className="px-4 pb-1 sm:pb-2"><CardTitle className="text-xs font-medium text-muted-foreground sm:text-sm">{role === "mensajero" ? "Entregas activas" : role === "dependiente" ? "Pedidos activos" : "Comandas activas"}</CardTitle></CardHeader>
          <CardContent className="px-4"><p className="text-2xl font-semibold text-foreground sm:text-3xl">3</p><p className="mt-1 text-[11px] text-muted-foreground sm:text-xs">En curso</p></CardContent>
        </Card>
        <Card className="gap-0 py-4">
          <CardHeader className="px-4 pb-1 sm:pb-2"><CardTitle className="text-xs font-medium text-muted-foreground sm:text-sm">Completadas</CardTitle></CardHeader>
          <CardContent className="px-4"><p className="text-2xl font-semibold text-foreground sm:text-3xl">{completedCount}</p><p className="mt-1 text-[11px] text-muted-foreground sm:text-xs">En este turno</p></CardContent>
        </Card>
        <Card className="gap-0 py-4">
          <CardHeader className="px-4 pb-1 sm:pb-2"><CardTitle className="text-xs font-medium text-muted-foreground sm:text-sm">Estado de turno</CardTitle></CardHeader>
          <CardContent className="px-4"><p className="text-2xl font-semibold text-foreground sm:text-3xl">{shift ? "Activo" : "—"}</p><p className="mt-1 text-[11px] text-muted-foreground sm:text-xs">{shift ? "En curso" : "Abre tu turno"}</p></CardContent>
        </Card>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-foreground">Módulos</h2>
          <p className="text-xs text-muted-foreground">Accesos rápidos</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {modules.map((m) => {
            const MIcon = m.icon;
            return (
              <Link key={m.href} href={m.href} className="group flex items-center gap-4 rounded-xl border bg-background p-4 shadow-sm transition-colors hover:bg-muted/30">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
                  <MIcon className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground">{m.label}</p>
                  <p className="truncate text-xs text-muted-foreground">{m.desc}</p>
                </div>
                <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border bg-background p-4 shadow-sm">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">¿Terminaste tu turno?</p>
              <p className="text-sm text-muted-foreground">Cierra el turno para registrar tu producción y notas.</p>
            </div>
            {!showClose ? (
              <Button variant="outline" className="w-full gap-2 sm:w-auto" onClick={() => setShowClose(true)} disabled={!shift}>
                <LogOut className="size-4" />
                Cerrar turno
              </Button>
            ) : null}
          </div>

          {showClose && shift ? (
            <div className="space-y-3 rounded-xl border bg-muted/20 p-3">
              <label className="block text-sm font-medium text-foreground" htmlFor="shift-notes">Notas del turno (opcional)</label>
              <textarea id="shift-notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Ej: Incidencias, observaciones, pendientes..." className="min-h-24 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-0 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50" />
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button className="w-full sm:w-auto" onClick={closeShift}>Confirmar cierre</Button>
                <Button variant="outline" className="w-full sm:w-auto" onClick={() => setShowClose(false)}>Cancelar</Button>
              </div>
            </div>
          ) : null}
          {!shift ? <p className="text-xs text-muted-foreground">Debes abrir un turno antes de cerrarlo.</p> : null}
        </div>
      </section>
    </div>
  );
}
