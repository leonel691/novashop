import type { Metadata } from "next";
import { AuthSplitPage } from "@/components/auth/auth-split-page";

export const metadata: Metadata = {
  title: "Connexion & inscription",
  description:
    "Connectez-vous ou créez un compte NovaShop pour suivre vos commandes et vos favoris.",
};

export default function AuthPage() {
  return <AuthSplitPage />;
}
