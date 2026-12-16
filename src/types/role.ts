export const ROLES = ["barista", "dependiente", "cocinero", "mensajero"] as const;

export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: Record<Role, string> = {
  barista: "Barista",
  dependiente: "Dependiente",
  cocinero: "Cocina",
  mensajero: "Mensajero",
};

export const ROLE_ROUTES: Record<Role, string> = {
  barista: "/barista",
  dependiente: "/dependiente",
  cocinero: "/cocinero",
  mensajero: "/mensajero",
};
