"use client";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminProductForm } from "@/components/admin/admin-product-form";
import { AdminProductsList } from "@/components/admin/admin-products-list";

export function AdminProductsPage() {
  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Produits & catalogue"
        description="Liste du catalogue en base et création d’articles via l’API admin."
      />
      <AdminProductsList />
      <div id="nouveau">
        <AdminProductForm embedded />
      </div>
    </div>
  );
}
