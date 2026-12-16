import { Badge } from "@/components/ui/badge";
import type { OrderStatus } from "@/features/orders/types";
import type { Role } from "@/types/role";

const STATUS_STYLES: Record<OrderStatus, "warning" | "info" | "success" | "muted" | "destructive"> = {
  pendiente: "warning",
  en_preparacion: "info",
  listo: "success",
  entregado: "success",
  cancelado: "destructive",
};

export function getStatusLabel(status: OrderStatus, role: Role): string {
  if (role === "mensajero") {
    if (status === "pendiente") return "Asignado";
    if (status === "en_preparacion") return "En camino";
    if (status === "entregado") return "Entregado";
  }
  const map: Record<OrderStatus, string> = {
    pendiente: "Pendiente",
    en_preparacion: "En preparación",
    listo: "Listo",
    entregado: "Entregado",
    cancelado: "Cancelado",
  };
  return map[status];
}

export function StatusBadge({ status, role }: { status: OrderStatus; role: Role }) {
  return <Badge variant={STATUS_STYLES[status]}>{getStatusLabel(status, role)}</Badge>;
}
