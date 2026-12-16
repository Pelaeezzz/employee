import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { MiseEnPlaceView } from "@/features/kitchen/mise-en-place-view";

export default async function Page() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "barista") redirect(`/${user.role}`);
  return <MiseEnPlaceView contextLabel="Barra" />;
}
