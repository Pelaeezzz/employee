import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { TareasView } from "@/features/kitchen/tareas-view";

export default async function TareasPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "cocinero") redirect(`/${user.role}`);
  return <TareasView />;
}
