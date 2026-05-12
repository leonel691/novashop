import type { Metadata } from "next";
import { AdminStockTable } from "@/components/admin/admin-stock-table";

export const metadata: Metadata = {
  title: "Stock",
};

export default function AdminStockPage() {
  return <AdminStockTable />;
}
