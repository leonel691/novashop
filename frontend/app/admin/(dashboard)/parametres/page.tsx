import type { Metadata } from "next";
import { AdminSettingsView } from "@/components/admin/admin-settings-view";

export const metadata: Metadata = {
  title: "Paramètres",
};

export default function AdminSettingsPage() {
  return (
    <AdminModulePlaceholder
      variant="settings"
      title="Paramètres boutique"
      description="Devises actives, arrondis, SEO, webhooks paiement et MFA admin (FR-025, .docs D)."
      docRefs={[
        "ExchangeRate — taux de conversion (FR-035)",
        "AuditLog — journalisation des actions admin",
      ]}
    />
  );
}
