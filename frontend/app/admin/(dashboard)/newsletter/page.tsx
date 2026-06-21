import type { Metadata } from "next";
import { AdminNewsletterView } from "@/components/admin/admin-newsletter-view";

export const metadata: Metadata = {
  title: "Newsletter",
};

export default function AdminNewsletterPage() {
  return <AdminNewsletterView />;
}
