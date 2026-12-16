import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { IpvLocationsView } from "@/features/orders/components/ipv-locations-view";

export default async function IpvPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "mensajero") redirect(`/${user.role}`);
  return <IpvLocationsView contextLabel="Mensajero / Inventario" />;
}
