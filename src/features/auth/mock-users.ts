import type { User } from "@/types/user";

export type MockUser = User & { password: string };

export const MOCK_USERS: MockUser[] = [
  {
    id: "u-cocinero",
    name: "Carlos Ramírez",
    email: "cocinero@demo.com",
    password: "123456",
    role: "cocinero",
  },
  {
    id: "u-barista",
    name: "María López",
    email: "barista@demo.com",
    password: "123456",
    role: "barista",
  },
  {
    id: "u-dependiente",
    name: "Ana García",
    email: "dependiente@demo.com",
    password: "123456",
    role: "dependiente",
  },
  {
    id: "u-mensajero",
    name: "Luis Pérez",
    email: "mensajero@demo.com",
    password: "123456",
    role: "mensajero",
  },
];

export function authenticate(email: string, password: string): User | null {
  const found = MOCK_USERS.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
  );
  if (!found) return null;
  const { password: _pw, ...user } = found;
  return user;
}
