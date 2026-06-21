"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { categories } from "@/lib/mock-data";
import { productStatusLabels, type ProductStatusKey } from "@/lib/admin-demo-data";
import {
  createAdminProduct,
  fetchAdminCategories,
  hasAdminApi,
  updateAdminProduct,
  type AdminCategoryRow,
} from "@/lib/admin-api";
import { cn } from "@/lib/utils";
import {
  AdminProductMediaDropzone,
  type ProductMediaItem,
} from "@/components/admin/admin-product-media-dropzone";

const selectClass = cn(
  "h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-900",
  "outline-none transition-colors focus:border-nova-700 focus:ring-2 focus:ring-nova-800/20",
);

const catalogCategories = categories.filter((c) => c.id !== "all");

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function AdminProductForm({ embedded = false }: { embedded?: boolean }) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [brand, setBrand] = useState("");
  const [status, setStatus] = useState<ProductStatusKey>("draft");
  const [apiCategories, setApiCategories] = useState<AdminCategoryRow[] | null>(null);
  const [categoryId, setCategoryId] = useState(catalogCategories[0]?.id ?? "vetements");

  useEffect(() => {
    if (!hasAdminApi()) return;
    fetchAdminCategories().then((cats) => {
      if (cats?.length) {
        setApiCategories(cats);
        setCategoryId(cats[0].slug);
      }
    });
  }, []);

  const categoryOptions = useMemo(() => {
    if (apiCategories?.length) {
      return apiCategories.map((c) => ({ id: c.slug, label: c.name }));
    }
    return catalogCategories.map((c) => ({ id: c.id, label: c.label }));
  }, [apiCategories]);
  const [currency, setCurrency] = useState("XAF");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("0");
  const [imageUrl, setImageUrl] = useState("");
  const [mediaItems, setMediaItems] = useState<ProductMediaItem[]>([]);
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: "ok" | "err"; text: string } | null>(
    null,
  );

  const categoryLabel = useMemo(
    () => categoryOptions.find((c) => c.id === categoryId)?.label ?? "",
    [categoryId, categoryOptions],
  );

  function handleMediaChange(items: ProductMediaItem[]) {
    setMediaItems(items);
    setImageUrl(items[0]?.preview ?? "");
  }

  function syncUrlToGallery() {
    const url = imageUrl.trim();
    if (!url) {
      if (mediaItems.length > 0 && mediaItems.every((i) => i.source === "url")) {
        setMediaItems([]);
      }
      return;
    }
    if (!/^https?:\/\//i.test(url)) return;

    if (mediaItems.length === 0) {
      setMediaItems([{ id: crypto.randomUUID(), preview: url, name: "Image URL", source: "url" }]);
      return;
    }
    if (mediaItems[0].source === "url") {
      setMediaItems([{ ...mediaItems[0], preview: url }, ...mediaItems.slice(1)]);
    }
  }

  function resetForm() {
    mediaItems.filter((i) => i.source === "file").forEach((i) => URL.revokeObjectURL(i.preview));
    setName("");
    setSlug("");
    setDescription("");
    setBrand("");
    setPrice("");
    setStock("0");
    setImageUrl("");
    setMediaItems([]);
    setFeedback(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);

    if (!hasAdminApi()) {
      setFeedback({
        kind: "err",
        text: "Définissez NEXT_PUBLIC_API_BASE (ex. http://localhost:4000/api/v1) pour enregistrer sur le serveur.",
      });
      return;
    }

    const slugFinal = slug.trim() || slugify(name);
    if (!slugFinal || !name.trim()) {
      setFeedback({ kind: "err", text: "Nom et slug sont requis." });
      return;
    }
    const priceNum = Number.parseInt(price, 10);
    if (Number.isNaN(priceNum) || priceNum < 0) {
      setFeedback({ kind: "err", text: "Prix invalide." });
      return;
    }
    const stockNum = Number.parseInt(stock, 10);
    const sku = `SKU-${slugFinal.replace(/-/g, "_").toUpperCase()}`;

    setPending(true);
    const created = await createAdminProduct({
      name: name.trim(),
      slug: slugFinal,
      description: description.trim() || "—",
      brand: brand.trim() || undefined,
      categorySlug: categoryId,
      sku,
      price: priceNum,
      currency,
      stock: Number.isNaN(stockNum) ? 0 : stockNum,
    });
    setPending(false);

    if (!created.ok) {
      setFeedback({
        kind: "err",
        text: created.message || "Erreur création produit.",
      });
      return;
    }

    const productId = created.data.id;

    if (productId && status !== "draft") {
      const patched = await updateAdminProduct(productId, { status });
      if (!patched.ok) {
        setFeedback({
          kind: "err",
          text: `Produit créé mais statut non mis à jour : ${patched.message}`,
        });
        return;
      }
    }

    setFeedback({
      kind: "ok",
      text: productId
        ? `Produit enregistré (id ${productId.slice(0, 8)}…). Statut : ${productStatusLabels[status]}.`
        : "Produit créé sur le serveur.",
    });
  }

  return (
    <div className={embedded ? "space-y-0" : "space-y-8"}>
      {!embedded ? (
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
            Produits & articles catalogue
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Création via POST{" "}
            <span className="font-mono text-xs">/admin/products</span>
            {hasAdminApi()
              ? " — API configurée."
              : " — configurez NEXT_PUBLIC_API_BASE pour la persistance."}
          </p>
        </div>
      ) : null}

      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
          <CardHeader>
            <CardTitle>Nouvel article</CardTitle>
            <CardDescription>
              Champs alignés sur le modèle Product (.docs). Les médias se gèrent par glisser-déposer à droite.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-medium text-neutral-700" htmlFor="p-name">
                  Nom du produit
                </label>
                <Input
                  id="p-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Ex. Robe lin mélangé"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-neutral-700" htmlFor="p-slug">
                  Slug URL
                </label>
                <Input
                  id="p-slug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="robe-lin-melange (auto si vide)"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-neutral-700" htmlFor="p-brand">
                  Marque (optionnel)
                </label>
                <Input
                  id="p-brand"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="NovaShop Studio"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-neutral-700" htmlFor="p-cat">
                  Catégorie
                </label>
                <select
                  id="p-cat"
                  className={selectClass}
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                >
                  {categoryOptions.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-neutral-500">
                  Libellé : <strong>{categoryLabel}</strong> (slug API = id :{" "}
                  <span className="font-mono">{categoryId}</span>)
                </p>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-neutral-700" htmlFor="p-status">
                  Statut publication
                </label>
                <select
                  id="p-status"
                  className={selectClass}
                  value={status}
                  onChange={(e) => setStatus(e.target.value as ProductStatusKey)}
                >
                  {(Object.keys(productStatusLabels) as ProductStatusKey[]).map((key) => (
                    <option key={key} value={key}>
                      {productStatusLabels[key]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-neutral-700" htmlFor="p-price">
                  Prix
                </label>
                <Input
                  id="p-price"
                  type="number"
                  min={0}
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="24900"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-neutral-700" htmlFor="p-stock">
                  Stock initial (variante par défaut)
                </label>
                <Input
                  id="p-stock"
                  type="number"
                  min={0}
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  placeholder="0"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-neutral-700" htmlFor="p-currency">
                  Devise
                </label>
                <select
                  id="p-currency"
                  className={selectClass}
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                >
                  <option value="XAF">XAF — Franc CFA</option>
                  <option value="EUR">EUR</option>
                  <option value="USD">USD</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <ImageDropzone
                  label="Image principale"
                  value={imageUrl}
                  onChange={setImageUrl}
                  hint="Glissez-déposez ou collez une URL. L’image est enregistrée comme référence (aperçu local)."
                />
              </div>
              <div className="sm:col-span-2">
=======
>>>>>>> 198280d3104809e91417db8befdd1ff4a57df75c
                <label className="mb-1.5 block text-sm font-medium text-neutral-700" htmlFor="p-desc">
                  Description
                </label>
                <textarea
                  id="p-desc"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className={cn(
                    "min-h-[120px] w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm",
                    "placeholder:text-neutral-400 focus:border-nova-700 focus:outline-none focus:ring-2 focus:ring-nova-800/20",
                  )}
                  placeholder="Texte long, matière, entretien…"
                />
              </div>
            </div>

            {feedback ? (
              <p
                className={cn(
                  "rounded-xl px-4 py-3 text-sm ring-1",
                  feedback.kind === "ok"
                    ? "bg-emerald-50 text-emerald-900 ring-emerald-200/80"
                    : "bg-red-50 text-red-900 ring-red-200/80",
                )}
              >
                {feedback.text}
              </p>
            ) : null}

            <div className="flex flex-wrap gap-3">
              <Button type="submit" variant="teal" disabled={pending}>
                {pending ? "Enregistrement…" : "Enregistrer l’article"}
              </Button>
              <Button type="button" variant="secondary" onClick={resetForm}>
                Réinitialiser
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

        <div className="space-y-6 xl:sticky xl:top-24 xl:self-start">
          <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
            <CardHeader>
              <CardTitle>Images du produit</CardTitle>
              <CardDescription>
                Déposez plusieurs visuels, réordonnez-les par glisser-déposer. La première devient l’image principale.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AdminProductMediaDropzone items={mediaItems} onChange={handleMediaChange} />
              <div className="mt-5 border-t border-neutral-100 pt-5">
                <label className="mb-1.5 block text-sm font-medium text-neutral-700" htmlFor="p-image">
                  Ou coller une URL
                </label>
                <Input
                  id="p-image"
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  onBlur={syncUrlToGallery}
                  placeholder="https://images.unsplash.com/…"
                />
                <p className="mt-1.5 text-xs text-neutral-500">
                  Upload serveur à brancher — l’aperçu et l’URL principale sont synchronisés localement.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
