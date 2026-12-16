import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { JornadaCompletadaView } from "@/features/shift/jornada-completada-view";

export default async function JornadaCompletadaPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "dependiente") redirect(`/${user.role}`);
  return <JornadaCompletadaView name={user.name} role="dependiente" />;
}
