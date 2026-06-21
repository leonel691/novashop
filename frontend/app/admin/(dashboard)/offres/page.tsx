import type { Metadata } from "next";
import { AdminModulePlaceholder } from "@/components/admin/admin-module-placeholder";

export const metadata: Metadata = {
  title: "Offres & promos",
};

export default function AdminOffersPage() {
  return (
    <AdminModulePlaceholder
      variant="offers"
      title="Offres & codes promo"
      description="Gestion des promotions, périodes et éligibilité — module administration (.docs section D)."
      docRefs={[
        "FR-004 — CRUD catalogue et règles métier",
        "Coupons, périodes et conditions d’éligibilité (Order, Coupon)",
      ]}
    />
  );
}
