/** Client HTTP pour le back-office → `/api/v1/admin/*` (voir .docs). */

function apiBase(): string {
  return process.env.NEXT_PUBLIC_API_BASE ?? "";
}

async function getJson<T>(path: string): Promise<T | null> {
  const base = apiBase();
  if (!base) return null;
  const url = `${base.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function sendJson<T>(
  method: "POST" | "PATCH",
  path: string,
  body: unknown,
): Promise<{ ok: true; data: T } | { ok: false; status: number; message: string }> {
  const base = apiBase();
  if (!base) {
    return { ok: false, status: 0, message: "NEXT_PUBLIC_API_BASE non défini." };
  }
  const url = `${base.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
  try {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const text = await res.text();
    let data: unknown = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }
    if (!res.ok) {
      const message =
        typeof data === "object" && data !== null && "message" in data
          ? String((data as { message: unknown }).message)
          : res.statusText;
      return { ok: false, status: res.status, message };
    }
    return { ok: true, data: data as T };
  } catch (e) {
    return {
      ok: false,
      status: 0,
      message: e instanceof Error ? e.message : "Erreur réseau",
    };
  }
}

export type AdminOverviewResponse = {
  visitors: number;
  purchases: number;
  conversionRate: number;
  revenue: number;
  avgBasket: number;
};

export type AdminFunnelStep = { step: string; count: number };

export type AdminTopProduct = {
  id: string;
  name: string;
  slug: string;
  category: string;
  stock: number;
  price: number;
  currency: string;
};

export type AdminProductVariant = {
  id: string;
  sku: string;
  price: number;
  currency: string;
  stock: number;
};

export type AdminProductRow = {
  id: string;
  name: string;
  slug: string;
  status: string;
  category: string;
  variants: AdminProductVariant[];
};

export async function fetchAdminOverview(): Promise<AdminOverviewResponse | null> {
  return getJson<AdminOverviewResponse>("/admin/analytics/overview");
}

export async function fetchAdminFunnel(): Promise<AdminFunnelStep[] | null> {
  const data = await getJson<AdminFunnelStep[]>("/admin/analytics/funnel");
  return data;
}

export async function fetchAdminTopProducts(): Promise<AdminTopProduct[] | null> {
  const data = await getJson<AdminTopProduct[]>("/admin/analytics/top-products");
  return data;
}

export async function fetchAdminProducts(): Promise<AdminProductRow[] | null> {
  const data = await getJson<AdminProductRow[]>("/admin/products");
  return data;
}

export type CreateAdminProductPayload = {
  name: string;
  slug: string;
  description: string;
  brand?: string;
  categorySlug: string;
  sku: string;
  price: number;
  currency?: string;
  stock?: number;
};

/** Prisma product row returned by POST /admin/products (includes `id` for follow-up PATCH). */
export type CreateAdminProductResponse = {
  id: string;
};

export async function createAdminProduct(payload: CreateAdminProductPayload) {
  return sendJson<CreateAdminProductResponse>("POST", "/admin/products", payload);
}

export async function updateAdminProduct(
  id: string,
  payload: {
    name?: string;
    description?: string;
    brand?: string;
    status?: "draft" | "active" | "archived";
  },
) {
  return sendJson<unknown>("PATCH", `/admin/products/${id}`, payload);
}

export async function patchAdminStock(variantId: string, delta: number) {
  return sendJson<{ variantId: string; quantity: number; updatedAt: string }>(
    "PATCH",
    `/admin/stock/${variantId}`,
    { delta },
  );
}

export type AdminClientRow = {
  id: string;
  email: string;
  fullName: string | null;
  lastLoginAt: string | null;
  createdAt: string;
};

export type AdminTrackingEventRow = {
  id: string;
  name: string;
  session: string;
  channel: string;
  device: string;
  at: string;
};

export type AdminChannelSlice = {
  name: string;
  value: number;
  color: string;
  count: number;
};

export type AdminSalesPoint = { label: string; revenue: number; orders: number };

export type AdminCategoryRow = { id: string; slug: string; name: string };

export type AdminOrderApiRow = {
  id: string;
  number: string;
  customer: string;
  total: number;
  currency: string;
  status: string;
  createdAt: string;
};

export async function fetchAdminClients(): Promise<AdminClientRow[] | null> {
  return getJson<AdminClientRow[]>("/admin/clients");
}

export async function fetchAdminRecentEvents(): Promise<AdminTrackingEventRow[] | null> {
  return getJson<AdminTrackingEventRow[]>("/admin/analytics/events");
}

export async function fetchAdminChannels(): Promise<AdminChannelSlice[] | null> {
  return getJson<AdminChannelSlice[]>("/admin/analytics/channels");
}

export async function fetchAdminSalesSeries(): Promise<AdminSalesPoint[] | null> {
  return getJson<AdminSalesPoint[]>("/admin/analytics/sales-series");
}

export async function fetchAdminCategories(): Promise<AdminCategoryRow[] | null> {
  return getJson<AdminCategoryRow[]>("/admin/categories");
}

export async function fetchAdminOrders(): Promise<AdminOrderApiRow[] | null> {
  return getJson<AdminOrderApiRow[]>("/admin/orders");
}

export function adminExportUrl(format: "csv" | "json" = "csv"): string | null {
  const base = apiBase();
  if (!base) return null;
  return `${base.replace(/\/$/, "")}/admin/analytics/export?format=${format}`;
}

export function hasAdminApi(): boolean {
  return Boolean(apiBase());
}
