export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  currency: string;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  discountPct?: number;
  deliveryDays?: number;
  tag?: string;
  isNew?: boolean;
};

/** Catégories MVP (.docs) — navigation boutique */
export const categories = [
  { id: "all", label: "Tout le catalogue", icon: "layout-grid" as const },
  { id: "vetements", label: "Vêtements", icon: "shirt" as const },
  { id: "chaussures", label: "Chaussures", icon: "footprints" as const },
  { id: "bijoux", label: "Bijoux", icon: "gem" as const },
  { id: "accessoires", label: "Accessoires", icon: "watch" as const },
  { id: "tech", label: "Tech & lifestyle", icon: "headphones" as const },
];

/** Onglets aperçu accueil — univers produits, pas pièces */
export const catalogTabs = [
  { id: "vetements", label: "Vêtements" },
  { id: "chaussures", label: "Chaussures" },
  { id: "bijoux", label: "Bijoux" },
  { id: "accessoires", label: "Accessoires" },
  { id: "tech", label: "Tech" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "T-shirt coton bio coupe relax",
    slug: "tshirt-coton-bio",
    price: 12500,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    category: "Vêtements",
    rating: 4.8,
    reviews: 214,
    discountPct: 10,
    deliveryDays: 2,
    isNew: true,
  },
  {
    id: "2",
    name: "Robe fluide midi printemps",
    slug: "robe-midi-printemps",
    price: 28900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
    category: "Vêtements",
    rating: 4.9,
    reviews: 156,
    deliveryDays: 3,
    isNew: true,
  },
  {
    id: "3",
    name: "Jean slim indigo",
    slug: "jean-slim-indigo",
    price: 22900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80",
    category: "Vêtements",
    rating: 4.7,
    reviews: 402,
  },
  {
    id: "4",
    name: "Sneakers cuir & mesh",
    slug: "sneakers-cuir-mesh",
    price: 45900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    category: "Chaussures",
    rating: 4.9,
    reviews: 1204,
    tag: "Best-seller",
    deliveryDays: 2,
    isNew: true,
  },
  {
    id: "5",
    name: "Mocassins ville cuir",
    slug: "mocassins-ville",
    price: 38900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=800&q=80",
    category: "Chaussures",
    rating: 4.6,
    reviews: 88,
  },
  {
    id: "6",
    name: "Bracelet argent tressé",
    slug: "bracelet-argent",
    price: 15900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80",
    category: "Bijoux",
    rating: 4.8,
    reviews: 64,
    isNew: true,
  },
  {
    id: "7",
    name: "Colliers layering doré",
    slug: "colliers-layering",
    price: 18900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc1c50?w=800&q=80",
    category: "Bijoux",
    rating: 4.7,
    reviews: 91,
    discountPct: 15,
  },
  {
    id: "8",
    name: "Sac cabas cuir texturé",
    slug: "sac-cabas-cuir",
    price: 34900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
    category: "Accessoires",
    rating: 4.8,
    reviews: 201,
    deliveryDays: 3,
  },
  {
    id: "9",
    name: "Lunettes solaires polarisées",
    slug: "lunettes-polarisees",
    price: 21900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80",
    category: "Accessoires",
    rating: 4.5,
    reviews: 73,
  },
  {
    id: "10",
    name: "Montre chronographe acier",
    slug: "montre-chrono-acier",
    price: 52900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
    category: "Accessoires",
    rating: 4.9,
    reviews: 176,
  },
  {
    id: "11",
    name: "Casque sans fil ANC",
    slug: "casque-sans-fil-anc",
    price: 49900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    category: "Tech",
    rating: 5.0,
    reviews: 890,
    discountPct: 8,
  },
  {
    id: "12",
    name: "Enceinte portable étanche",
    slug: "enceinte-portable",
    price: 27900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e2?w=800&q=80",
    category: "Tech",
    rating: 4.6,
    reviews: 142,
  },
  {
    id: "13",
    name: "Sweat à capuche unisexe",
    slug: "sweat-capuche-unisexe",
    price: 19900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
    category: "Vêtements",
    rating: 4.6,
    reviews: 98,
  },
  {
    id: "14",
    name: "Sandales cuir tressé",
    slug: "sandales-cuir-tresse",
    price: 24900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80",
    category: "Chaussures",
    rating: 4.5,
    reviews: 54,
  },
  {
    id: "15",
    name: "Baskets running légères",
    slug: "baskets-running",
    price: 41900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80",
    category: "Chaussures",
    rating: 4.8,
    reviews: 312,
  },
  {
    id: "16",
    name: "Boucles d’oreilles créoles",
    slug: "boucles-oreilles-creoles",
    price: 9900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80",
    category: "Bijoux",
    rating: 4.6,
    reviews: 41,
  },
  {
    id: "17",
    name: "Bague minimaliste argent",
    slug: "bague-minimaliste",
    price: 12900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80",
    category: "Bijoux",
    rating: 4.7,
    reviews: 67,
  },
  {
    id: "18",
    name: "Ceinture cuir classique",
    slug: "ceinture-cuir-classique",
    price: 14900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1624222247344-550fb60583fd?w=800&q=80",
    category: "Accessoires",
    rating: 4.4,
    reviews: 29,
  },
  {
    id: "19",
    name: "Montre connectée sport",
    slug: "montre-connectee-sport",
    price: 59900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
    category: "Tech",
    rating: 4.7,
    reviews: 203,
  },
  {
    id: "20",
    name: "Chargeur sans fil 15W",
    slug: "chargeur-sans-fil-15w",
    price: 12900,
    currency: "XAF",
    image:
      "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&q=80",
    category: "Tech",
    rating: 4.5,
    reviews: 156,
  },
];

/** Mise en avant catalogue — liens vers filtres boutique */
export const catalogHighlights = [
  {
    title: "Vêtements",
    slug: "vetements",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80",
    subs: ["T-shirts", "Robes & jupes", "Pantalons"],
  },
  {
    title: "Chaussures",
    slug: "chaussures",
    image:
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&q=80",
    subs: ["Sneakers", "Ville", "Casual"],
  },
  {
    title: "Bijoux & accessoires",
    slug: "bijoux",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80",
    subs: ["Colliers", "Bracelets", "Sacs & ceintures"],
  },
];

export type InspirationCategory = "mode" | "accessoires" | "ambiance" | "street";

export type InspirationLook = {
  id: string;
  image: string;
  title: string;
  category: InspirationCategory;
  tags: string[];
  shopQuery: string;
  featured?: boolean;
  size: "hero" | "tall" | "wide" | "square" | "sm";
};

export const inspirationCategories: { id: InspirationCategory | "all"; label: string }[] = [
  { id: "all", label: "Tous" },
  { id: "mode", label: "Mode" },
  { id: "accessoires", label: "Accessoires" },
  { id: "ambiance", label: "Ambiance" },
  { id: "street", label: "Street" },
];

export const inspirationLooks: InspirationLook[] = [
  {
    id: "look-01",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=80",
    title: "Shopping day — manteau & sacs",
    category: "mode",
    tags: ["Femme", "Automne"],
    shopQuery: "manteau",
    featured: true,
    size: "hero",
  },
  {
    id: "look-02",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=80",
    title: "Ambiance boutique premium",
    category: "ambiance",
    tags: ["Retail", "Lumière"],
    shopQuery: "boutique",
    featured: true,
    size: "tall",
  },
  {
    id: "look-03",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80",
    title: "Palette neutre & textures",
    category: "mode",
    tags: ["Minimal", "Lin"],
    shopQuery: "vetements",
    size: "square",
  },
  {
    id: "look-04",
    image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=900&q=80",
    title: "Essentiels homme — flat lay",
    category: "street",
    tags: ["Homme", "Casual"],
    shopQuery: "homme",
    featured: true,
    size: "square",
  },
  {
    id: "look-05",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&q=80",
    title: "Robe fluide — soirée",
    category: "mode",
    tags: ["Femme", "Soirée"],
    shopQuery: "robe",
    size: "tall",
  },
  {
    id: "look-06",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&q=80",
    title: "Streetwear color block",
    category: "street",
    tags: ["Urbain", "Couleurs"],
    shopQuery: "street",
    featured: true,
    size: "wide",
  },
  {
    id: "look-07",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=900&q=80",
    title: "Denim & sneakers",
    category: "street",
    tags: ["Denim", "Sneakers"],
    shopQuery: "jean",
    size: "sm",
  },
  {
    id: "look-08",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&q=80",
    title: "Bijoux dorés — layering",
    category: "accessoires",
    tags: ["Bijoux", "Or"],
    shopQuery: "bijoux",
    size: "sm",
  },
  {
    id: "look-09",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&q=80",
    title: "Sacs cuir & city bag",
    category: "accessoires",
    tags: ["Cuir", "Work"],
    shopQuery: "sac",
    featured: true,
    size: "square",
  },
  {
    id: "look-10",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=900&q=80",
    title: "Vitrine & merchandising",
    category: "ambiance",
    tags: ["VM", "Saison"],
    shopQuery: "nouveautes",
    size: "wide",
  },
  {
    id: "look-11",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=900&q=80",
    title: "Tailoring — costume structuré",
    category: "mode",
    tags: ["Homme", "Formel"],
    shopQuery: "costume",
    size: "tall",
  },
  {
    id: "look-12",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e64c?w=900&q=80",
    title: "Summer linen — plage urbaine",
    category: "mode",
    tags: ["Été", "Lin"],
    shopQuery: "lin",
    size: "square",
  },
  {
    id: "look-13",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=80",
    title: "Accessoires ceinture & montre",
    category: "accessoires",
    tags: ["Homme", "Détails"],
    shopQuery: "accessoires",
    size: "sm",
  },
  {
    id: "look-14",
    image: "https://images.unsplash.com/photo-1558171815-175cdeb7d891?w=900&q=80",
    title: "Lifestyle café & slow fashion",
    category: "ambiance",
    tags: ["Lifestyle", "Slow"],
    shopQuery: "lifestyle",
    size: "square",
  },
  {
    id: "look-15",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900&q=80",
    title: "Couches oversize — hiver",
    category: "street",
    tags: ["Oversize", "Hiver"],
    shopQuery: "pull",
    size: "wide",
  },
  {
    id: "look-16",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=900&q=80",
    title: "Maille douce & tons pastel",
    category: "mode",
    tags: ["Maille", "Pastel"],
    shopQuery: "maille",
    size: "sm",
  },
  {
    id: "look-17",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900&q=80",
    title: "Sacs bandoulière — mix textures",
    category: "accessoires",
    tags: ["Sacs", "Mix"],
    shopQuery: "bandouliere",
    size: "tall",
  },
  {
    id: "look-18",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=900&q=80",
    title: "Rayonnage & palette bois",
    category: "ambiance",
    tags: ["Concept store", "Bois"],
    shopQuery: "deco",
    size: "square",
  },
  {
    id: "look-19",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&q=80",
    title: "Portrait editorial — gold hour",
    category: "mode",
    tags: ["Editorial", "Portrait"],
    shopQuery: "editorial",
    featured: true,
    size: "hero",
  },
  {
    id: "look-20",
    image: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=900&q=80",
    title: "Sneakers statement",
    category: "street",
    tags: ["Chaussures", "Limited"],
    shopQuery: "sneakers",
    size: "sm",
  },
];

/** @deprecated Utiliser `inspirationLooks` */
export const inspirations = inspirationLooks.map((l) => l.image);

export const testimonials = [
  {
    id: "t1",
    name: "Hamida J.",
    role: "Cliente — Douala",
    quote:
      "Commande vêtements + chaussures : livraison rapide, qualité au rendez-vous. MTN MoMo sans friction.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    id: "t2",
    name: "Marc N.",
    role: "Entrepreneur",
    quote:
      "Catalogue varié (tech, accessoires, mode). Suivi de commande clair — exactement ce qu’on attend pour l’Afrique centrale.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    id: "t3",
    name: "Léa K.",
    role: "Styliste",
    quote:
      "Interface premium, photos nettes, filtres utiles. J’achète bijoux et sacs ici régulièrement.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
];
