import type { Metadata } from "next";
import { AdminSalesView } from "@/components/admin/admin-sales-view";

export const metadata: Metadata = {
  title: "Ventes",
};

export default function AdminSalesPage() {
  return <AdminSalesView />;
}
