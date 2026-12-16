import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { RoleDesempeno } from "@/features/shift/role-desempeno";

export default async function DesempenoPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "cocinero") redirect(`/${user.role}`);
  return <RoleDesempeno role="cocinero" />;
}
