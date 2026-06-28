import type { Metadata } from "next";
import { AdminClientsView } from "@/components/admin/admin-clients-view";

export const metadata: Metadata = {
  title: "Clients",
};

export default function AdminClientsPage() {
  return <AdminClientsView />;
}
