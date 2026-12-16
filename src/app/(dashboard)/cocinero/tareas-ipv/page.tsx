import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { IpvView } from "@/features/orders/components/ipv-view";

export default async function TareasIpvPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "cocinero") redirect(`/${user.role}`);

  return <IpvView />;
}
