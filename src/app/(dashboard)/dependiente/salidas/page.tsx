import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { SalidasView } from "@/features/kitchen/salidas-view";

export default async function Page() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "dependiente") redirect(`/${user.role}`);
  return <SalidasView contextLabel="Dependiente" />;
}
