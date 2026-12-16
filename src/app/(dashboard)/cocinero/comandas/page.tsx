import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { ComandasView } from "@/features/orders/components/comandas-view";

export default async function ComandasPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "cocinero") redirect(`/${user.role}`);

  return <ComandasView />;
}
