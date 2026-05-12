export type ApiProductListItem = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: { id: string; name: string; slug: string };
  price: number;
  currency: string;
  stock: number;
};

export type ApiProductListResponse = {
  items: ApiProductListItem[];
  nextCursor: string | null;
};

function apiBase() {
  return process.env.NEXT_PUBLIC_API_BASE ?? "";
}

export async function fetchProducts(params: {
  q?: string;
  category?: string;
  limit?: number;
}): Promise<ApiProductListResponse | null> {
  const base = apiBase();
  if (!base) return null;
  const url = new URL(`${base.replace(/\/$/, "")}/products`);
  if (params.q) url.searchParams.set("q", params.q);
  if (params.category) url.searchParams.set("category", params.category);
  if (params.limit) url.searchParams.set("limit", String(params.limit));

  const res = await fetch(url.toString(), { cache: "no-store" });
  if (!res.ok) return null;
  return (await res.json()) as ApiProductListResponse;
}

