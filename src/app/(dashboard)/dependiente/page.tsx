import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { RoleHome } from "@/features/shift/role-home";

export default async function DependienteHomePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "dependiente") redirect(`/${user.role}`);

  return <RoleHome role="dependiente" name={user.name} />;
}
