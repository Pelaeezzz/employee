import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { ComprasView } from "@/features/orders/components/compras-view";

export default async function ComprasPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "mensajero") redirect(`/${user.role}`);
  return <ComprasView />;
}
