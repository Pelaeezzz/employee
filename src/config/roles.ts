import type { Role } from "@/types/role";
import {
  ChefHat,
  Coffee,
  Store,
  Bike,
  LayoutDashboard,
  ClipboardList,
  BookOpen,
  ClipboardCheck,
  TrendingUp,
  Wallet,
  PackageMinus,
  CookingPot,
  ListChecks,
  Boxes,
  type LucideIcon,
} from "lucide-react";

export type RoleConfig = {
  role: Role;
  label: string;
  route: string;
  icon: LucideIcon;
  description: string;
  accent: string;
};

export const ROLE_CONFIG: Record<Role, RoleConfig> = {
  cocinero: {
    role: "cocinero",
    label: "Cocina",
    route: "/cocinero",
    icon: ChefHat,
    description: "Portal del trabajador - Cocina",
    accent: "bg-orange-500",
  },
  barista: {
    role: "barista",
    label: "Barista",
    route: "/barista",
    icon: Coffee,
    description: "Gestión de pedidos de barra",
    accent: "bg-amber-500",
  },
  dependiente: {
    role: "dependiente",
    label: "Dependiente",
    route: "/dependiente",
    icon: Store,
    description: "Gestión de ventas y pedidos",
    accent: "bg-emerald-500",
  },
  mensajero: {
    role: "mensajero",
    label: "Mensajero",
    route: "/mensajero",
    icon: Bike,
    description: "Gestión de entregas",
    accent: "bg-sky-500",
  },
};

export type NavIconName =
  | "dashboard"
  | "orders"
  | "recipes"
  | "tasks"
  | "performance"
  | "salary"
  | "outputs"
  | "prep"
  | "checklist"
  | "inventory";

export type NavItem = {
  label: string;
  href: string;
  icon: NavIconName;
};

export function getNavItems(role: Role): NavItem[] {
  const base = ROLE_CONFIG[role];

  if (role === "cocinero") {
    return [
      { label: "Inicio", href: base.route, icon: "dashboard" },
      { label: "Comandas", href: `${base.route}/comandas`, icon: "orders" },
      { label: "Salidas", href: `${base.route}/salidas`, icon: "outputs" },
      { label: "Elaboraciones", href: `${base.route}/elaboraciones`, icon: "prep" },
      { label: "Recetario", href: `${base.route}/recetario`, icon: "recipes" },
      { label: "Mise en place", href: `${base.route}/mise-en-place`, icon: "checklist" },
      { label: "Tareas", href: `${base.route}/tareas`, icon: "tasks" },
      { label: "IPV", href: `${base.route}/tareas-ipv`, icon: "inventory" },
      { label: "Mi desempeño", href: `${base.route}/desempeno`, icon: "performance" },
      { label: "Mi salario", href: `${base.route}/salario`, icon: "salary" },
    ];
  }

  if (role === "barista") {
    return [
      { label: "Inicio", href: base.route, icon: "dashboard" },
      { label: "Comandas", href: `${base.route}/comandas`, icon: "orders" },
      { label: "Salidas", href: `${base.route}/salidas`, icon: "outputs" },
      { label: "Elaboraciones", href: `${base.route}/elaboraciones`, icon: "prep" },
      { label: "Recetario", href: `${base.route}/recetario`, icon: "recipes" },
      { label: "Mise en place", href: `${base.route}/mise-en-place`, icon: "checklist" },
      { label: "Tareas", href: `${base.route}/tareas`, icon: "tasks" },
      { label: "IPV", href: `${base.route}/tareas-ipv`, icon: "inventory" },
      { label: "Mi desempeño", href: `${base.route}/desempeno`, icon: "performance" },
      { label: "Mi salario", href: `${base.route}/salario`, icon: "salary" },
    ];
  }

  if (role === "dependiente") {
    return [
      { label: "Inicio", href: base.route, icon: "dashboard" },
      { label: "Mesas", href: `${base.route}/mesas`, icon: "orders" },
      { label: "Pedidos", href: `${base.route}/pedidos`, icon: "checklist" },
      { label: "Salidas", href: `${base.route}/salidas`, icon: "outputs" },
      { label: "Tareas", href: `${base.route}/tareas`, icon: "tasks" },
      { label: "IPV", href: `${base.route}/tareas-ipv`, icon: "inventory" },
      { label: "Mi desempeño", href: `${base.route}/desempeno`, icon: "performance" },
      { label: "Mi salario", href: `${base.route}/salario`, icon: "salary" },
    ];
  }

  // mensajero
  return [
    { label: "Inicio", href: base.route, icon: "dashboard" },
    { label: "Compras", href: `${base.route}/compras`, icon: "orders" },
    { label: "Entregas", href: `${base.route}/entregas`, icon: "checklist" },
    { label: "IPV", href: `${base.route}/tareas-ipv`, icon: "inventory" },
    { label: "Tareas", href: `${base.route}/tareas`, icon: "tasks" },
    { label: "Mi desempeño", href: `${base.route}/desempeno`, icon: "performance" },
    { label: "Mi salario", href: `${base.route}/salario`, icon: "salary" },
  ];
}
