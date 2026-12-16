import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { RoleHome } from "@/features/shift/role-home";

export default async function BaristaHomePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "barista") redirect(`/${user.role}`);

  return <RoleHome role="barista" name={user.name} />;
}
