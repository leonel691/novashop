import type { Metadata } from "next";
import { AdminProductsPage } from "@/components/admin/admin-products-page";

export const metadata: Metadata = {
  title: "Produits",
};

export default function AdminProductsRoute() {
  return <AdminProductsPage />;
}
