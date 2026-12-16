import { redirect } from "next/navigation";
import { getCurrentUser, routeForRole } from "@/lib/auth";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  redirect(routeForRole(user.role));
}
