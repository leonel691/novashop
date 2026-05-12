import type { Metadata } from "next";
import { AdminOrdersView } from "@/components/admin/admin-orders-view";

export const metadata: Metadata = {
  title: "Commandes",
};

export default function AdminOrdersPage() {
  return <AdminOrdersView />;
}
