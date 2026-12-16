import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { RecetarioView } from "@/features/orders/components/recetario-view";

export default async function Page() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "barista") redirect(`/${user.role}`);
  return <RecetarioView contextLabel="Barra" />;
}
