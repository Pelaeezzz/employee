import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { RoleSalario } from "@/features/shift/role-salario";

export default async function SalarioPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "cocinero") redirect(`/${user.role}`);
  return <RoleSalario role="cocinero" />;
}
