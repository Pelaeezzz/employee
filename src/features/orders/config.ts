import type { OrderStatus } from "./types";
import type { Role } from "@/types/role";

export type StatusColumn = {
  status: OrderStatus;
  label: string;
  shortLabel: string;
};

export const KITCHEN_COLUMNS: StatusColumn[] = [
  { status: "pendiente", label: "Pendientes", shortLabel: "Pendiente" },
  { status: "en_preparacion", label: "En preparación", shortLabel: "En preparación" },
  { status: "listo", label: "Listos", shortLabel: "Listo" },
];

export const DELIVERY_COLUMNS: StatusColumn[] = [
  { status: "pendiente", label: "Asignados", shortLabel: "Asignado" },
  { status: "en_preparacion", label: "En camino", shortLabel: "En camino" },
  { status: "entregado", label: "Entregados", shortLabel: "Entregado" },
];

export function getColumnsForRole(role: Role): StatusColumn[] {
  if (role === "mensajero") return DELIVERY_COLUMNS;
  return KITCHEN_COLUMNS;
}

export function getStationForRole(role: Role) {
  switch (role) {
    case "cocinero":
      return "cocina" as const;
    case "barista":
      return "barra" as const;
    case "dependiente":
      return "ventas" as const;
    case "mensajero":
      return "reparto" as const;
  }
}

export const STATUS_LABELS: Record<OrderStatus, string> = {
  pendiente: "Pendiente",
  en_preparacion: "En preparación",
  listo: "Listo",
  entregado: "Entregado",
  cancelado: "Cancelado",
};

export function getNextStatus(status: OrderStatus, role: Role): OrderStatus | null {
  if (role === "mensajero") {
    if (status === "pendiente") return "en_preparacion";
    if (status === "en_preparacion") return "entregado";
    return null;
  }
  if (status === "pendiente") return "en_preparacion";
  if (status === "en_preparacion") return "listo";
  return null;
}

export function getActionLabel(status: OrderStatus, role: Role): string | null {
  if (role === "mensajero") {
    if (status === "pendiente") return "Iniciar entrega";
    if (status === "en_preparacion") return "Marcar entregado";
    return null;
  }
  if (status === "pendiente") return "Comenzar";
  if (status === "en_preparacion") return "Marcar listo";
  return null;
}
