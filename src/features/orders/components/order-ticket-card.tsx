"use client";

import { Clock, MapPin, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/status-badge";
import type { Order, OrderStatus } from "@/features/orders/types";
import type { Role } from "@/types/role";
import { getActionLabel } from "@/features/orders/config";

function minutesAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.max(0, Math.floor(diff / 60000));
  if (mins < 1) return "Ahora";
  if (mins === 1) return "1 min";
  return `${mins} min`;
}

export function OrderTicketCard({
  order,
  role,
  onAdvance,
}: {
  order: Order;
  role: Role;
  onAdvance: (id: string, next: OrderStatus) => void;
}) {
  const action = getActionLabel(order.status, role);

  const nextStatus = (() => {
    if (role === "mensajero") {
      if (order.status === "pendiente") return "en_preparacion" as const;
      if (order.status === "en_preparacion") return "entregado" as const;
      return null;
    }
    if (order.status === "pendiente") return "en_preparacion" as const;
    if (order.status === "en_preparacion") return "listo" as const;
    return null;
  })();

  return (
    <Card className="gap-0 overflow-hidden border-border/70 py-0 shadow-sm">
      <CardHeader className="space-y-2 border-b bg-muted/20 px-4 py-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <CardTitle className="text-base font-semibold tracking-tight">
                {order.ticket}
              </CardTitle>
              {order.priority === "alta" ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-semibold text-red-700 dark:bg-red-900/40 dark:text-red-300">
                  <AlertCircle className="size-3" />
                  Prioridad
                </span>
              ) : null}
            </div>
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {order.customer ?? "Sin cliente"}
            </p>
          </div>
          <StatusBadge status={order.status} role={role} />
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" />
            {minutesAgo(order.createdAt)}
          </span>
          {order.destination ? (
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5" />
              <span className="truncate">{order.destination}</span>
            </span>
          ) : null}
        </div>
      </CardHeader>

      <CardContent className="space-y-3 px-4 py-3">
        <ul className="space-y-1.5">
          {order.items.map((item, idx) => (
            <li key={idx} className="flex items-start justify-between gap-3 text-sm">
              <span className="text-foreground">
                <span className="mr-2 inline-flex min-w-5 items-center justify-center rounded bg-secondary px-1.5 py-0.5 text-[11px] font-semibold text-secondary-foreground">
                  {item.quantity}
                </span>
                {item.name}
              </span>
            </li>
          ))}
        </ul>

        {order.items.some((i) => i.note) ? (
          <div className="space-y-1 rounded-md bg-amber-50 px-2.5 py-2 text-xs text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
            {order.items
              .filter((i) => i.note)
              .map((i, idx) => (
                <p key={idx}>
                  <span className="font-medium">{i.name}:</span> {i.note}
                </p>
              ))}
          </div>
        ) : null}

        {order.notes ? (
          <p className="rounded-md bg-muted px-2.5 py-2 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Nota:</span> {order.notes}
          </p>
        ) : null}

        {action && nextStatus ? (
          <Button
            className="w-full"
            size="sm"
            onClick={() => onAdvance(order.id, nextStatus)}
          >
            {action}
          </Button>
        ) : (
          <div className="rounded-md border border-dashed px-3 py-2 text-center text-xs text-muted-foreground">
            Pedido completado
          </div>
        )}
      </CardContent>
    </Card>
  );
}
