import { PrismaClient, ProductStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const categories = [
    { slug: "vetements", name: "Vêtements" },
    { slug: "chaussures", name: "Chaussures" },
    { slug: "bijoux", name: "Bijoux" },
    { slug: "accessoires", name: "Accessoires" },
    { slug: "tech", name: "Tech" },
  ];

  const cat = new Map<string, string>();
  for (const c of categories) {
    const row = await prisma.category.upsert({
      where: { slug: c.slug },
      update: { name: c.name },
      create: { slug: c.slug, name: c.name },
    });
    cat.set(c.slug, row.id);
  }

  const products = [
    {
      slug: "tshirt-coton-bio",
      name: "T-shirt coton bio coupe relax",
      description: "T-shirt premium, coupe relax. Démo API NovaShop.",
      categorySlug: "vetements",
      price: 12500,
      currency: "XAF",
      stock: 78,
    },
    {
      slug: "robe-midi-printemps",
      name: "Robe fluide midi printemps",
      description: "Robe midi légère. Démo API NovaShop.",
      categorySlug: "vetements",
      price: 28900,
      currency: "XAF",
      stock: 34,
    },
    {
      slug: "sneakers-cuir-mesh",
      name: "Sneakers cuir & mesh",
      description: "Sneakers confort. Démo API NovaShop.",
      categorySlug: "chaussures",
      price: 45900,
      currency: "XAF",
      stock: 19,
    },
    {
      slug: "bracelet-argent",
      name: "Bracelet argent tressé",
      description: "Bracelet argent. Démo API NovaShop.",
      categorySlug: "bijoux",
      price: 15900,
      currency: "XAF",
      stock: 52,
    },
    {
      slug: "casque-sans-fil-anc",
      name: "Casque sans fil ANC",
      description: "Casque audio réduction de bruit. Démo API NovaShop.",
      categorySlug: "tech",
      price: 49900,
      currency: "XAF",
      stock: 12,
    },
  ];

  for (const p of products) {
    const categoryId = cat.get(p.categorySlug);
    if (!categoryId) continue;

    const product = await prisma.product.upsert({
      where: { slug: p.slug },
      update: {
        name: p.name,
        description: p.description,
        status: ProductStatus.active,
        categoryId,
      },
      create: {
        slug: p.slug,
        name: p.name,
        description: p.description,
        status: ProductStatus.active,
        categoryId,
        variants: {
          create: {
            sku: `SKU-${p.slug.toUpperCase()}`,
            price: p.price,
            currency: p.currency,
            inventory: { create: { quantity: p.stock, lowThreshold: 28 } },
          },
        },
      },
      include: { variants: true },
    });

    const variant = await prisma.productVariant.findFirst({
      where: { productId: product.id },
      orderBy: { createdAt: "asc" },
    });
    if (variant) {
      await prisma.inventory.upsert({
        where: { variantId: variant.id },
        update: { quantity: p.stock },
        create: { variantId: variant.id, quantity: p.stock, lowThreshold: 28 },
      });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

