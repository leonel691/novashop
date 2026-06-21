import type { Metadata } from "next";
import { AdminOffersView } from "@/components/admin/admin-offers-view";

export const metadata: Metadata = {
  title: "Offres & promos",
};

export default function AdminOffersPage() {
  return <AdminOffersView />;
}
