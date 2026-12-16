import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { MiseEnPlaceView } from "@/features/kitchen/mise-en-place-view";

export default async function MiseEnPlacePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "cocinero") redirect(`/${user.role}`);
  return <MiseEnPlaceView />;
}
