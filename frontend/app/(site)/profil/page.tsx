import type { Metadata } from "next";
import { ProfilView } from "@/components/profil/profil-view";

export const metadata: Metadata = {
  title: "Mon profil",
  description: "Compte NovaShop, panier, favoris et préférences.",
};

export default function ProfilPage() {
  return <ProfilView />;
}
