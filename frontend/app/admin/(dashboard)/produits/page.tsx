import type { Metadata } from "next";
import { AdminProductForm } from "@/components/admin/admin-product-form";

export const metadata: Metadata = {
  title: "Produits",
};

export default function AdminProductsPage() {
  return <AdminProductForm />;
}
