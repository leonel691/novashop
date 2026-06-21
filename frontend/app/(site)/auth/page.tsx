import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthSplitPage } from "@/components/auth/auth-split-page";

export const metadata: Metadata = {
  title: "Connexion & inscription",
  description:
    "Connectez-vous ou créez un compte NovaShop pour suivre vos commandes et vos favoris.",
};

type PageProps = {
  searchParams: Promise<{ next?: string; mode?: string; error?: string }>;
};

function AuthFallback() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-16">
      <p className="text-sm text-neutral-500">Chargement…</p>
    </div>
  );
}

export default async function AuthPage({ searchParams }: PageProps) {
  const sp = await searchParams;

  return (
    <Suspense fallback={<AuthFallback />}>
      <AuthSplitPage
        initialMode={sp.mode === "signup" ? "signup" : "login"}
        defaultNext={sp.next}
        urlError={sp.error}
      />
    </Suspense>
  );
}
