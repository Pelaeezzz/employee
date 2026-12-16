import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { RoleHome } from "@/features/shift/role-home";

export default async function MensajeroHomePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "mensajero") redirect(`/${user.role}`);

  return <RoleHome role="mensajero" name={user.name} />;
}
