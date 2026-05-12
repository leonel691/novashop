import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { AdminAnalyticsQueryDto } from "./dto/admin-analytics.dto";
import { CreateAdminProductDto, UpdateAdminProductDto } from "./dto/create-product.dto";

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async analyticsOverview(_query: AdminAnalyticsQueryDto) {
    const now = new Date();
    const from = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const [visitors, purchases, revenueAgg] = await Promise.all([
      this.prisma.trackingEvent.groupBy({
        by: ["sessionId"],
        where: {
          occurredAt: { gte: from },
          eventName: "page_view",
        },
      }),
      this.prisma.trackingEvent.count({
        where: {
          occurredAt: { gte: from },
          eventName: "order_completed",
        },
      }),
      this.prisma.productVariant.aggregate({
        _sum: { price: true },
      }),
    ]);

    const visitorCount = visitors.length;
    const conversion = visitorCount > 0 ? purchases / visitorCount : 0;
    return {
      visitors: visitorCount,
      purchases,
      conversionRate: Number(conversion.toFixed(4)),
      revenue: revenueAgg._sum.price ?? 0,
      avgBasket: purchases > 0 ? Math.round((revenueAgg._sum.price ?? 0) / purchases) : 0,
    };
  }

  async analyticsFunnel() {
    const eventNames = [
      "page_view",
      "product_view",
      "add_to_cart",
      "checkout_started",
      "order_completed",
    ] as const;
    const counts = await Promise.all(
      eventNames.map((eventName) =>
        this.prisma.trackingEvent.count({
          where: { eventName },
        }),
      ),
    );
    return eventNames.map((name, i) => ({ step: name, count: counts[i] }));
  }

  async topProducts() {
    const rows = await this.prisma.product.findMany({
      take: 10,
      orderBy: { updatedAt: "desc" },
      include: { variants: { include: { inventory: true } }, category: true },
    });
    return rows.map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      category: p.category.name,
      stock: p.variants.reduce((acc, v) => acc + (v.inventory?.quantity ?? 0), 0),
      price: p.variants[0]?.price ?? 0,
      currency: p.variants[0]?.currency ?? "XAF",
    }));
  }

  async listAdminProducts() {
    const rows = await this.prisma.product.findMany({
      orderBy: { updatedAt: "desc" },
      include: { category: true, variants: { include: { inventory: true } } },
    });
    return rows.map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      status: p.status,
      category: p.category.slug,
      variants: p.variants.map((v) => ({
        id: v.id,
        sku: v.sku,
        price: v.price,
        currency: v.currency,
        stock: v.inventory?.quantity ?? 0,
      })),
    }));
  }

  async createAdminProduct(dto: CreateAdminProductDto) {
    const category = await this.prisma.category.findUnique({
      where: { slug: dto.categorySlug },
      select: { id: true },
    });
    if (!category) throw new NotFoundException("CATEGORY_NOT_FOUND");

    return this.prisma.product.create({
      data: {
        name: dto.name,
        slug: dto.slug,
        description: dto.description,
        brand: dto.brand,
        status: "draft",
        categoryId: category.id,
        variants: {
          create: {
            sku: dto.sku,
            price: dto.price,
            currency: dto.currency ?? "XAF",
            inventory: { create: { quantity: dto.stock ?? 0, lowThreshold: 28 } },
          },
        },
      },
      include: { variants: { include: { inventory: true } }, category: true },
    });
  }

  async updateAdminProduct(id: string, dto: UpdateAdminProductDto) {
    return this.prisma.product.update({
      where: { id },
      data: {
        name: dto.name,
        description: dto.description,
        brand: dto.brand,
        status: dto.status,
      },
      include: { variants: true, category: true },
    });
  }

  async updateStock(variantId: string, delta: number) {
    const row = await this.prisma.inventory.findUnique({
      where: { variantId },
      select: { id: true, quantity: true },
    });
    if (!row) throw new NotFoundException("INVENTORY_NOT_FOUND");

    return this.prisma.inventory.update({
      where: { variantId },
      data: { quantity: Math.max(0, row.quantity + delta) },
      select: { variantId: true, quantity: true, updatedAt: true },
    });
  }
}

