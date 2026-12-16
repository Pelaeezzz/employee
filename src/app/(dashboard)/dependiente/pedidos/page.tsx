import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { OrderBoard } from "@/features/orders/components/order-board";
import { MOCK_ORDERS } from "@/features/orders/mock-orders";

export default async function Page() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "dependiente") redirect(`/${user.role}`);
  return <OrderBoard role="dependiente" initialOrders={MOCK_ORDERS} />;
}
