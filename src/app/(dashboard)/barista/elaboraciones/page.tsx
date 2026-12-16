import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { ElaboracionesView } from "@/features/kitchen/elaboraciones-view";

export default async function Page() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "barista") redirect(`/${user.role}`);
  return <ElaboracionesView contextLabel="Barra" />;
}
