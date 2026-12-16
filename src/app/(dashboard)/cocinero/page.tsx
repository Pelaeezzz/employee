import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { RoleHome } from "@/features/shift/role-home";

export default async function CocineroHomePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "cocinero") redirect(`/${user.role}`);

  return <RoleHome role="cocinero" name={user.name} />;
}
