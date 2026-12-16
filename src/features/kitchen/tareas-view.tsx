"use client";

import { useState } from "react";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Task = { id: string; title: string; shift: string; done: boolean };

const INITIAL: Task[] = [
  { id: "t1", title: "Limpiar el frízer", shift: "Turno mañana", done: false },
  { id: "t2", title: "Limpiar el estante de secos", shift: "Turno mañana", done: true },
  { id: "t3", title: "Revisar fechas de vencimiento", shift: "Turno mañana", done: false },
  { id: "t4", title: "Sanitizar mesa de preparación", shift: "Todos los turnos", done: false },
];

export function TareasView({ contextLabel = "Cocina" }: { contextLabel?: string }) {
  const [tasks, setTasks] = useState(INITIAL);
  const done = tasks.filter((t) => t.done).length;

  function toggle(id: string) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{contextLabel}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">Tareas del turno</h1>
        <p className="mt-1 text-sm text-muted-foreground">Tareas asignadas por el propietario para este turno.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Card className="gap-0 py-4"><CardContent className="px-4"><p className="text-xs text-muted-foreground">Completadas</p><p className="mt-1 text-2xl font-semibold text-emerald-600">{done}</p></CardContent></Card>
        <Card className="gap-0 py-4"><CardContent className="px-4"><p className="text-xs text-muted-foreground">Pendientes</p><p className="mt-1 text-2xl font-semibold text-amber-600">{tasks.length - done}</p></CardContent></Card>
        <Card className="col-span-2 gap-0 py-4 sm:col-span-1"><CardContent className="px-4"><p className="text-xs text-muted-foreground">Progreso</p><p className="mt-1 text-2xl font-semibold text-foreground">{Math.round((done / tasks.length) * 100)}%</p></CardContent></Card>
      </div>

      <Card className="py-0 shadow-sm">
        <CardHeader className="border-b px-5 py-4"><CardTitle className="text-base">Lista de tareas</CardTitle></CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {tasks.map((task) => (
              <button key={task.id} type="button" onClick={() => toggle(task.id)} className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-muted/20">
                {task.done ? <CheckCircle2 className="size-5 shrink-0 text-emerald-600" /> : <Circle className="size-5 shrink-0 text-muted-foreground" />}
                <div className="min-w-0 flex-1">
                  <p className={cn("text-sm font-medium", task.done ? "text-muted-foreground line-through" : "text-foreground")}>{task.title}</p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-muted-foreground"><Clock className="size-3.5" />{task.shift}</p>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

