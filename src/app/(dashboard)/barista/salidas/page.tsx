import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { SalidasView } from "@/features/kitchen/salidas-view";

export default async function Page() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "barista") redirect(`/${user.role}`);
  return <SalidasView contextLabel="Barra" />;
}
