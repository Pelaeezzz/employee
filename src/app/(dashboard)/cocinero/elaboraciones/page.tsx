import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { ElaboracionesView } from "@/features/kitchen/elaboraciones-view";

export default async function ElaboracionesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "cocinero") redirect(`/${user.role}`);
  return <ElaboracionesView />;
}
