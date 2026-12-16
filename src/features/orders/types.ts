export type OrderStatus = "pendiente" | "en_preparacion" | "listo" | "entregado" | "cancelado";

export type OrderItem = {
  name: string;
  quantity: number;
  note?: string;
};

export type Order = {
  id: string;
  ticket: string;
  customer?: string;
  items: OrderItem[];
  status: OrderStatus;
  createdAt: string; // ISO
  station: "cocina" | "barra" | "ventas" | "reparto";
  priority?: "normal" | "alta";
  destination?: string; // for delivery
  notes?: string;
};
