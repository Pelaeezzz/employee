import type { Order } from "./types";

const now = Date.now();
const min = (n: number) => new Date(now - n * 60_000).toISOString();

export const MOCK_ORDERS: Order[] = [
  {
    id: "o-1001",
    ticket: "A-101",
    customer: "Mesa 3",
    station: "cocina",
    status: "pendiente",
    createdAt: min(4),
    priority: "alta",
    items: [
      { name: "Hamburguesa clásica", quantity: 2, note: "Sin cebolla" },
      { name: "Papas fritas", quantity: 1 },
    ],
    notes: "Sin cebolla en una",
  },
  {
    id: "o-1002",
    ticket: "A-102",
    customer: "Mesa 7",
    station: "cocina",
    status: "pendiente",
    createdAt: min(9),
    items: [
      { name: "Pasta al pesto", quantity: 1 },
      { name: "Ensalada César", quantity: 1 },
    ],
  },
  {
    id: "o-1003",
    ticket: "A-103",
    customer: "Para llevar",
    station: "cocina",
    status: "en_preparacion",
    createdAt: min(12),
    items: [
      { name: "Pizza margarita", quantity: 1 },
      { name: "Limonada", quantity: 2 },
    ],
  },
  {
    id: "o-1004",
    ticket: "A-104",
    customer: "Mesa 1",
    station: "cocina",
    status: "en_preparacion",
    createdAt: min(16),
    priority: "alta",
    items: [
      { name: "Salmón a la plancha", quantity: 1 },
      { name: "Arroz primavera", quantity: 1 },
    ],
  },
  {
    id: "o-1005",
    ticket: "A-099",
    customer: "Mesa 5",
    station: "cocina",
    status: "listo",
    createdAt: min(22),
    items: [
      { name: "Sándwich club", quantity: 2 },
      { name: "Sopa del día", quantity: 2 },
    ],
  },
  // Barra / barista
  {
    id: "o-2001",
    ticket: "B-201",
    customer: "Mesa 2",
    station: "barra",
    status: "pendiente",
    createdAt: min(3),
    items: [
      { name: "Cappuccino", quantity: 2 },
      { name: "Croissant", quantity: 2 },
    ],
  },
  {
    id: "o-2002",
    ticket: "B-202",
    customer: "Para llevar",
    station: "barra",
    status: "en_preparacion",
    createdAt: min(7),
    items: [{ name: "Latte helado", quantity: 1, note: "Leche de almendra" }],
  },
  {
    id: "o-2003",
    ticket: "B-200",
    customer: "Mesa 8",
    station: "barra",
    status: "listo",
    createdAt: min(15),
    items: [
      { name: "Americano", quantity: 1 },
      { name: "Jugo natural", quantity: 1 },
    ],
  },
  // Ventas / dependiente
  {
    id: "o-3001",
    ticket: "V-301",
    customer: "Cliente mostrador",
    station: "ventas",
    status: "pendiente",
    createdAt: min(5),
    items: [
      { name: "Pan integral", quantity: 2 },
      { name: "Leche 1L", quantity: 1 },
    ],
  },
  {
    id: "o-3002",
    ticket: "V-302",
    customer: "Pedido telefónico",
    station: "ventas",
    status: "en_preparacion",
    createdAt: min(10),
    items: [
      { name: "Caja de galletas", quantity: 3 },
      { name: "Café molido 500g", quantity: 1 },
    ],
    notes: "Empacar para regalo",
  },
  {
    id: "o-3003",
    ticket: "V-300",
    customer: "Cliente mostrador",
    station: "ventas",
    status: "listo",
    createdAt: min(18),
    items: [{ name: "Torta chocolate", quantity: 1 }],
  },
  // Reparto / mensajero
  {
    id: "o-4001",
    ticket: "D-401",
    customer: "Juan Pérez",
    station: "reparto",
    status: "pendiente",
    createdAt: min(6),
    destination: "Calle 45 #12-30",
    items: [
      { name: "Pedido A-099", quantity: 1 },
    ],
    notes: "Llamar al llegar",
  },
  {
    id: "o-4002",
    ticket: "D-402",
    customer: "María Soto",
    station: "reparto",
    status: "en_preparacion",
    createdAt: min(20),
    destination: "Av. Central #8-15",
    items: [{ name: "Pedido V-300", quantity: 1 }],
  },
  {
    id: "o-4003",
    ticket: "D-400",
    customer: "Oficina Norte",
    station: "reparto",
    status: "entregado",
    createdAt: min(45),
    destination: "Cra 10 #22-05",
    items: [{ name: "Pedido A-090", quantity: 1 }],
  },
];
