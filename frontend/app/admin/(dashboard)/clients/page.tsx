import type { Metadata } from "next";
import { AdminModulePlaceholder } from "@/components/admin/admin-module-placeholder";

export const metadata: Metadata = {
  title: "Clients",
};

export default function AdminClientsPage() {
  return (
    <AdminModulePlaceholder
      variant="clients"
      title="Clients & segments"
      description="Comptes, rôles simple_user / supplier / admin, demandes fournisseur (.docs A & D)."
      docRefs={[
        "FR-001 — comptes clients",
        "FR-010 — passage fournisseur validé par admin",
        "FR-031 — segmentation automatique",
      ]}
    />
  );
}
