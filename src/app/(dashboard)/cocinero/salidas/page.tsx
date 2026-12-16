import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { SalidasView } from "@/features/kitchen/salidas-view";

export default async function SalidasPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "cocinero") redirect(`/${user.role}`);
  return <SalidasView />;
}
