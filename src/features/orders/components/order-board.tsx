"use client";

import { useMemo, useState } from "react";
import type { Order, OrderStatus } from "@/features/orders/types";
import type { Role } from "@/types/role";
import { getColumnsForRole, getStationForRole } from "@/features/orders/config";
import { OrderTicketCard } from "./order-ticket-card";
import { cn } from "@/lib/utils";
import { ClipboardList } from "lucide-react";

export function OrderBoard({
  role,
  initialOrders,
}: {
  role: Role;
  initialOrders: Order[];
}) {
  const station = getStationForRole(role);
  const columns = getColumnsForRole(role);

  const [orders, setOrders] = useState<Order[]>(() =>
    initialOrders.filter((o) => o.station === station),
  );
  const [activeMobileStatus, setActiveMobileStatus] = useState<OrderStatus>(columns[0].status);

  const byStatus = useMemo(() => {
    const map = new Map<OrderStatus, Order[]>();
    for (const col of columns) map.set(col.status, []);
    for (const order of orders) {
      const list = map.get(order.status);
      if (list) list.push(order);
      // orders with statuses outside columns (e.g. delivered shown in entregado col) handled above
    }
    // sort newest first within column
    for (const [k, list] of map) {
      list.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
      map.set(k, list);
    }
    return map;
  }, [orders, columns]);

  function handleAdvance(id: string, next: OrderStatus) {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: next } : o)));
  }

  return (
    <div className="space-y-3 md:space-y-4">
      {/* Mobile tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 md:hidden">
        {columns.map((col) => {
          const count = (byStatus.get(col.status) ?? []).length;
          const active = activeMobileStatus === col.status;
          return (
            <button
              key={col.status}
              type="button"
              onClick={() => setActiveMobileStatus(col.status)}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:text-foreground",
              )}
            >
              <span>{col.label}</span>
              <span
                className={cn(
                  "inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold",
                  active
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 md:gap-4 md:grid-cols-2 xl:grid-cols-3">
        {columns.map((col) => {
          const list = byStatus.get(col.status) ?? [];
          const isMobileActive = activeMobileStatus === col.status;
          return (
            <section
              key={col.status}
              className={cn(
                "min-h-[180px] flex-col rounded-xl border bg-background/60 md:flex md:min-h-[360px]",
                isMobileActive ? "flex" : "hidden md:flex",
              )}
            >
              <div className="flex items-center justify-between gap-3 border-b px-4 py-3">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold text-foreground">{col.label}</h2>
                  <span
                    className={cn(
                      "inline-flex min-w-6 items-center justify-center rounded-full px-2 py-0.5 text-xs font-semibold",
                      col.status === "pendiente" &&
                        "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
                      col.status === "en_preparacion" &&
                        "bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300",
                      (col.status === "listo" || col.status === "entregado") &&
                        "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
                    )}
                  >
                    {list.length}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-3 p-3">
                {list.length === 0 ? (
                  <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-10 text-center text-muted-foreground">
                    <ClipboardList className="size-8 opacity-50" />
                    <p className="text-sm">No hay pedidos en esta columna</p>
                  </div>
                ) : (
                  list.map((order) => (
                    <OrderTicketCard
                      key={order.id}
                      order={order}
                      role={role}
                      onAdvance={handleAdvance}
                    />
                  ))
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
