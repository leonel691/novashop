import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminLoginForm } from "./admin-login-form";

export const metadata: Metadata = {
  title: "Connexion admin",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const jar = await cookies();
  if (jar.get("novashop_admin")?.value === "1") {
    redirect("/admin");
  }

  return (
    <div className="min-h-screen bg-[#eef2f6] px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-lg rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-lg shadow-neutral-900/5 sm:p-8">
        <Link
          href="/"
          className="text-sm font-medium text-nova-800 underline-offset-2 hover:underline"
        >
          ← Retour à la boutique
        </Link>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-neutral-900">
          Administration NovaShop
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          Accès réservé. Après authentification, vous serez redirigé vers le tableau de bord{" "}
          <span className="font-mono text-neutral-800">/admin</span>.
        </p>
        <AdminLoginForm />
      </div>
    </div>
  );
}
