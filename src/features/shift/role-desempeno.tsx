import { TrendingUp, Clock, CheckCircle2, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Role } from "@/types/role";

const labels: Record<Role, { context: string; metric: string; note: string }> = {
  cocinero: { context: "Cocina", metric: "Comandas completadas", note: "Por comanda" },
  barista: { context: "Barra", metric: "Bebidas/comandas completadas", note: "Por comanda" },
  dependiente: { context: "Dependiente", metric: "Pedidos atendidos", note: "Por pedido" },
  mensajero: { context: "Reparto", metric: "Entregas completadas", note: "Por entrega" },
};

export function RoleDesempeno({ role }: { role: Role }) {
  const l = labels[role];
  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{l.context}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">Mi desempeño</h1>
        <p className="mt-1 text-sm text-muted-foreground">Resumen de tu rendimiento en el turno.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: l.metric, value: "32", icon: CheckCircle2, note: "Hoy" },
          { label: "Tiempo promedio", value: "11 min", icon: Clock, note: l.note },
          { label: "Tareas completadas", value: "8", icon: Target, note: "En el turno" },
          { label: "Eficiencia", value: "94%", icon: TrendingUp, note: "Objetivo: 90%" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="gap-0 py-4">
              <CardHeader className="flex flex-row items-center justify-between px-4 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{s.label}</CardTitle>
                <Icon className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent className="px-4">
                <p className="text-2xl font-semibold text-foreground">{s.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.note}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="py-5">
        <CardContent className="px-5">
          <p className="text-sm font-medium text-foreground">Observaciones</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Buen ritmo de trabajo durante el turno. Mantén el enfoque en tiempos y calidad.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
