import { products } from "@/lib/mock-data";

/** KPIs démo — alignés FR-012 / funnel (.docs) */
export const adminKpis = {
  revenue30d: 8_265_000,
  revenueTrendPct: 11,
  orders30d: 1645,
  ordersTrendPct: 4,
  visitors7d: 12_400,
  cartAdds7d: 1820,
  checkoutStarted7d: 640,
  buyers7d: 398,
};

/** Série pour graphique CA (aperçu 7 jours) */
export const salesSeries = [
  { label: "Lun", revenue: 520_000, orders: 42 },
  { label: "Mar", revenue: 610_000, orders: 51 },
  { label: "Mer", revenue: 480_000, orders: 38 },
  { label: "Jeu", revenue: 720_000, orders: 58 },
  { label: "Ven", revenue: 890_000, orders: 71 },
  { label: "Sam", revenue: 1_020_000, orders: 82 },
  { label: "Dim", revenue: 940_000, orders: 76 },
];

/** Funnel tracking (.docs événements) */
export const funnelSteps = [
  { id: "page_view", label: "Vues pages", count: 45_200 },
  { id: "product_view", label: "Vues produit", count: 18_400 },
  { id: "add_to_cart", label: "Ajouts panier", count: 3_820 },
  { id: "checkout_started", label: "Checkout démarré", count: 1_240 },
  { id: "order_completed", label: "Commandes payées", count: 418 },
];

export const trackingEventsSample = [
  {
    id: "e1",
    name: "add_to_cart",
    session: "sess_8a2…",
    channel: "direct",
    device: "mobile",
    at: "2026-05-12 09:14",
  },
  {
    id: "e2",
    name: "checkout_started",
    session: "sess_3f1…",
    channel: "social",
    device: "mobile",
    at: "2026-05-12 09:02",
  },
  {
    id: "e3",
    name: "page_view",
    session: "sess_9c0…",
    channel: "seo",
    device: "desktop",
    at: "2026-05-12 08:51",
  },
  {
    id: "e4",
    name: "order_completed",
    session: "sess_2b7…",
    channel: "email",
    device: "tablet",
    at: "2026-05-12 08:33",
  },
];

export type AdminOrderStatus =
  | "pending"
  | "paid"
  | "preparing"
  | "shipped"
  | "delivered";

export type AdminOrderRow = {
  id: string;
  number: string;
  customer: string;
  total: number;
  currency: string;
  status: AdminOrderStatus;
  createdAt: string;
};

export const mockOrdersAdmin: AdminOrderRow[] = [
  {
    id: "o1",
    number: "NS-240512-001",
    customer: "Hamida J.",
    total: 58_400,
    currency: "XAF",
    status: "paid",
    createdAt: "2026-05-12",
  },
  {
    id: "o2",
    number: "NS-240511-882",
    customer: "Marc N.",
    total: 129_900,
    currency: "XAF",
    status: "shipped",
    createdAt: "2026-05-11",
  },
  {
    id: "o3",
    number: "NS-240511-881",
    customer: "Léa K.",
    total: 22_900,
    currency: "XAF",
    status: "preparing",
    createdAt: "2026-05-11",
  },
  {
    id: "o4",
    number: "NS-240510-120",
    customer: "Client invité",
    total: 15_900,
    currency: "XAF",
    status: "delivered",
    createdAt: "2026-05-10",
  },
  {
    id: "o5",
    number: "NS-240510-119",
    customer: "Yves M.",
    total: 94_200,
    currency: "XAF",
    status: "pending",
    createdAt: "2026-05-10",
  },
];

/** Stock démo par produit — FR-007 seuils */
export const LOW_STOCK_THRESHOLD = 28;

export function buildInitialStock(): Record<string, number> {
  const base: Record<string, number> = {};
  products.forEach((p, i) => {
    base[p.id] = 12 + ((i * 17) % 140);
  });
  return base;
}

export const productStatusLabels = {
  draft: "Brouillon",
  active: "Actif",
  archived: "Archivé",
} as const;

export type ProductStatusKey = keyof typeof productStatusLabels;

export const stockMovementReasons = [
  { value: "receipt", label: "Réception fournisseur" },
  { value: "inventory", label: "Inventaire physique" },
  { value: "adjustment", label: "Correction manuelle" },
  { value: "return", label: "Retour client" },
  { value: "damage", label: "Casse / perte" },
] as const;
