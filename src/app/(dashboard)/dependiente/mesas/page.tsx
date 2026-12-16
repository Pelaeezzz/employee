import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { MesasView } from "@/features/orders/components/mesas-view";

export default async function MesasPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "dependiente") redirect(`/${user.role}`);
  return <MesasView />;
}
