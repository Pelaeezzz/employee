import { Wallet, TrendingUp, CalendarDays, Banknote } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Role } from "@/types/role";

const labels: Record<Role, string> = {
  cocinero: "Cocina",
  barista: "Barra",
  dependiente: "Dependiente",
  mensajero: "Reparto",
};

export function RoleSalario({ role }: { role: Role }) {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{labels[role]}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">Mi salario</h1>
        <p className="mt-1 text-sm text-muted-foreground">Estimado basado en tu producción y reglas de pago.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Producción del día", value: "5,520 CUP", icon: TrendingUp, note: "Acumulado" },
          { label: "Ganancia estimada", value: "1,800 CUP", icon: Wallet, note: "Regla activa" },
          { label: "Días trabajados", value: "12", icon: CalendarDays, note: "Este mes" },
          { label: "Pagado / Pendiente", value: "14,400 / 3,600", icon: Banknote, note: "CUP" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="gap-0 py-4">
              <CardHeader className="flex flex-row items-center justify-between px-4 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{s.label}</CardTitle>
                <Icon className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent className="px-4">
                <p className="text-xl font-semibold text-foreground sm:text-2xl">{s.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.note}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="py-5">
        <CardContent className="px-5">
          <p className="text-sm font-medium text-foreground">Nota</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Estos valores son de referencia (mock). El cálculo real dependerá de la configuración del negocio y los registros del backend.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
