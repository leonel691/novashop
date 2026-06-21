import type { Metadata } from "next";
import { AdminModulePlaceholder } from "@/components/admin/admin-module-placeholder";

export const metadata: Metadata = {
  title: "Newsletter",
};

export default function AdminNewsletterPage() {
  return (
    <AdminModulePlaceholder
      variant="newsletter"
      title="Newsletter & campagnes"
      description="Listes, envois et tracking d’ouvertures — CRM marketing (.docs K, FR-032 à FR-034)."
      docRefs={[
        "MarketingCampaign, CampaignDispatch, CustomerSegment",
        "Mesure ROI par campagne",
      ]}
    />
  );
}
