import type { Metadata } from "next";
import { AdminModulePlaceholder } from "@/components/admin/admin-module-placeholder";

export const metadata: Metadata = {
  title: "Ventes",
};

export default function AdminSalesPage() {
  return (
    <AdminModulePlaceholder
      variant="sales"
      title="Ventes & performance"
      description="Synthèse CA, paniers moyens et canaux — extension du tableau d’analytics (FR-012, FR-014)."
      docRefs={[
        "Exports CSV/JSON (FR-015)",
        "Filtres par période, canal, appareil, pays (FR-014)",
      ]}
    />
  );
}
