"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Camera,
  Heart,
  MapPin,
  Package,
  Settings,
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { avatarOptions, useProfileStore } from "@/lib/stores/use-profile";
import { useShoppingStore } from "@/lib/stores/use-shopping";

export function ProfilView() {
  const cartCount = useShoppingStore((s) => s.cartItemCount());
  const favCount = useShoppingStore((s) => s.favorites.length);
  const profile = useProfileStore((s) => s.profile);
  const avatarUrl = useProfileStore((s) => s.avatarUrl);
  const setAvatarUrl = useProfileStore((s) => s.setAvatarUrl);
  const updateProfile = useProfileStore((s) => s.updateProfile);
  const [form, setForm] = useState(profile);
  const [saved, setSaved] = useState(false);
  const initials = useMemo(
    () =>
      form.fullName
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((x) => x[0]?.toUpperCase())
        .join(""),
    [form.fullName],
  );

  function onUploadAvatar(file: File | null) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setAvatarUrl(reader.result);
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="min-h-[60vh] bg-neutral-50 pb-28 pt-8 sm:pt-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <div className="flex shrink-0 flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:w-72">
            <div className="mx-auto relative size-24 overflow-hidden rounded-full ring-2 ring-nova-900/10">
              {avatarUrl ? (
                <Image src={avatarUrl} alt="Photo de profil" fill className="object-cover" />
              ) : (
                <span className="flex size-full items-center justify-center bg-nova-surface text-2xl font-semibold text-nova-900">
                  {initials || "N"}
                </span>
              )}
            </div>
            <p className="mt-4 text-center font-semibold text-neutral-900">{form.fullName}</p>
            <p className="mt-1 text-center text-xs text-neutral-500">{form.email}</p>

            <label className="mt-4">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => onUploadAvatar(e.target.files?.[0] ?? null)}
              />
              <span className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50">
                <Camera className="size-4" />
                Ajouter une photo
              </span>
            </label>

            <p className="mt-4 text-xs font-semibold uppercase text-neutral-500">Choisir un avatar</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {avatarOptions.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAvatarUrl(a)}
                  className="relative size-14 overflow-hidden rounded-xl ring-1 ring-neutral-200"
                  aria-label="Sélectionner cet avatar"
                >
                  <Image src={a} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="min-w-0 flex-1 space-y-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
                Mon profil
              </h1>
              <p className="mt-2 text-sm text-neutral-600">
                Modifiez vos informations, votre photo de profil et gérez vos raccourcis.
              </p>
            </div>

            <Card className="border-neutral-200 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Informations personnelles</CardTitle>
                <CardDescription>
                  Ces informations sont sauvegardées localement sur cet appareil.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form
                  className="grid gap-3 sm:grid-cols-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    updateProfile(form);
                    setSaved(true);
                    window.setTimeout(() => setSaved(false), 2500);
                  }}
                >
                  <div className="sm:col-span-2">
                    <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-neutral-700">
                      Nom complet
                    </label>
                    <Input
                      id="fullName"
                      value={form.fullName}
                      onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-neutral-700">
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="vous@novashop.cm"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-neutral-700">
                      Téléphone
                    </label>
                    <Input
                      id="phone"
                      value={form.phone}
                      onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="+237..."
                    />
                  </div>
                  <div className="sm:col-span-2 flex items-center gap-3">
                    <Button type="submit">Enregistrer</Button>
                    {saved ? <p className="text-sm font-medium text-emerald-700">Profil mis à jour.</p> : null}
                  </div>
                </form>
              </CardContent>
            </Card>

            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="border-neutral-200 shadow-sm transition hover:shadow-md">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <ShoppingBag className="size-5 text-nova-800" />
                    Panier
                  </CardTitle>
                  <CardDescription>
                    {cartCount === 0
                      ? "Aucun article pour l’instant."
                      : `${cartCount} article(s) dans le panier.`}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full sm:w-auto">
                    <Link href="/panier">Voir le panier</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-neutral-200 shadow-sm transition hover:shadow-md">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Heart className="size-5 text-red-500" />
                    Favoris
                  </CardTitle>
                  <CardDescription>
                    {favCount === 0
                      ? "Aucun favori enregistré."
                      : `${favCount} article(s) liké(s).`}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="secondary" className="w-full sm:w-auto">
                    <Link href="/panier?tab=favoris">Voir les favoris</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-neutral-200 bg-neutral-50/80 shadow-sm sm:col-span-2">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Package className="size-5 text-neutral-600" />
                    Commandes
                  </CardTitle>
                  <CardDescription>
                    Historique des commandes — disponible après intégration backend.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="secondary" size="sm" disabled>
                    Aucune commande
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-neutral-200 bg-neutral-50/80 shadow-sm sm:col-span-2">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <MapPin className="size-5 text-neutral-600" />
                    Adresses
                  </CardTitle>
                  <CardDescription>
                    Livraison et facturation — à relier au compte client.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="secondary" size="sm" disabled>
                    Gérer les adresses
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-dashed border-neutral-300 bg-white sm:col-span-2">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Settings className="size-5 text-neutral-600" />
                    Préférences
                  </CardTitle>
                  <CardDescription>Langue, notifications, thème — à venir.</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
