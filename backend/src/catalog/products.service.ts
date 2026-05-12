import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { ListProductsDto } from "./dto/list-products.dto";

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(dto: ListProductsDto) {
    const where: any = {
      status: "active",
    };
    if (dto.q) {
      where.name = { contains: dto.q, mode: "insensitive" };
    }
    if (dto.category) {
      where.category = { slug: dto.category };
    }

    const limit = dto.limit ?? 24;
    const rows = await this.prisma.product.findMany({
      where,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: {
        category: true,
        variants: { include: { inventory: true } },
      },
    });

    return {
      items: rows.map((p) => {
        const v = p.variants[0];
        return {
          id: p.id,
          name: p.name,
          slug: p.slug,
          description: p.description,
          category: { id: p.category.id, name: p.category.name, slug: p.category.slug },
          price: v?.price ?? 0,
          currency: v?.currency ?? "XAF",
          stock: v?.inventory?.quantity ?? 0,
        };
      }),
      nextCursor: null,
    };
  }

  async bySlug(slug: string) {
    const p = await this.prisma.product.findFirst({
      where: { slug, status: "active" },
      include: {
        category: true,
        variants: { include: { inventory: true } },
      },
    });
    if (!p) throw new NotFoundException("PRODUCT_NOT_FOUND");

    return {
      id: p.id,
      name: p.name,
      slug: p.slug,
      description: p.description,
      category: { id: p.category.id, name: p.category.name, slug: p.category.slug },
      variants: p.variants.map((v) => ({
        id: v.id,
        sku: v.sku,
        title: v.title,
        price: v.price,
        currency: v.currency,
        stock: v.inventory?.quantity ?? 0,
        lowThreshold: v.inventory?.lowThreshold ?? 28,
      })),
    };
  }
}

