import type { Role } from "@/types/role";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export type Session = {
  user: User;
};
