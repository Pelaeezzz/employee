import { redirect } from "next/navigation";
import { getCurrentUser, routeForRole } from "@/lib/auth";

export default async function Home() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  redirect(routeForRole(user.role));
}
