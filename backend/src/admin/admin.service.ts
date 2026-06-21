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

  async listCategories() {
    return this.prisma.category.findMany({
      orderBy: { name: "asc" },
      select: { id: true, slug: true, name: true },
    });
  }

  async listClients() {
    const rows = await this.prisma.appUser.findMany({
      orderBy: [{ lastLoginAt: "desc" }, { createdAt: "desc" }],
      take: 200,
    });
    return rows.map((u) => ({
      id: u.id,
      email: u.email,
      fullName: u.fullName,
      lastLoginAt: u.lastLoginAt,
      createdAt: u.createdAt,
    }));
  }

  async listRecentEvents(limit = 40) {
    const rows = await this.prisma.trackingEvent.findMany({
      orderBy: { occurredAt: "desc" },
      take: limit,
      select: {
        id: true,
        eventName: true,
        sessionId: true,
        sourceChannel: true,
        deviceType: true,
        occurredAt: true,
      },
    });
    return rows.map((r) => ({
      id: r.id,
      name: r.eventName,
      session: r.sessionId.slice(0, 12) + "…",
      channel: r.sourceChannel ?? "direct",
      device: r.deviceType ?? "—",
      at: r.occurredAt.toISOString(),
    }));
  }

  async analyticsChannels() {
    const rows = await this.prisma.trackingEvent.groupBy({
      by: ["sourceChannel"],
      _count: { _all: true },
      where: { sourceChannel: { not: null } },
    });
    const total = rows.reduce((acc, r) => acc + r._count._all, 0) || 1;
    const palette = ["#0f766e", "#14b8a6", "#5eead4", "#99f6e4", "#ccfbf1", "#94a3b8"];
    return rows
      .filter((r) => r.sourceChannel)
      .map((r, i) => ({
        name: r.sourceChannel!,
        value: Math.round((r._count._all / total) * 100),
        color: palette[i % palette.length],
        count: r._count._all,
      }))
      .sort((a, b) => b.count - a.count);
  }

  async analyticsSalesSeries() {
    const now = new Date();
    const from = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const events = await this.prisma.trackingEvent.findMany({
      where: {
        occurredAt: { gte: from },
        eventName: { in: ["order_completed", "page_view"] },
      },
      select: { eventName: true, occurredAt: true, metadata: true },
    });

    const dayLabels = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
    const buckets: { label: string; revenue: number; orders: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      d.setHours(0, 0, 0, 0);
      buckets.push({
        label: dayLabels[d.getDay()],
        revenue: 0,
        orders: 0,
      });
    }

    for (const e of events) {
      const dayStart = new Date(e.occurredAt);
      dayStart.setHours(0, 0, 0, 0);
      const idx = buckets.findIndex((_, i) => {
        const target = new Date(now);
        target.setDate(target.getDate() - (6 - i));
        target.setHours(0, 0, 0, 0);
        return target.getTime() === dayStart.getTime();
      });
      if (idx < 0) continue;
      if (e.eventName === "order_completed") {
        buckets[idx].orders += 1;
        const meta = e.metadata as { total?: number } | null;
        buckets[idx].revenue += typeof meta?.total === "number" ? meta.total : 45_000;
      }
    }

    return buckets;
  }

  async listOrdersFromTracking() {
    const events = await this.prisma.trackingEvent.findMany({
      where: { eventName: "order_completed" },
      orderBy: { occurredAt: "desc" },
      take: 50,
    });
    return events.map((e, i) => {
      const meta = (e.metadata ?? {}) as {
        customer?: string;
        total?: number;
        currency?: string;
        status?: string;
      };
      const date = e.occurredAt.toISOString().slice(0, 10);
      return {
        id: e.id,
        number: `NS-${date.replace(/-/g, "")}-${String(i + 1).padStart(3, "0")}`,
        customer: meta.customer ?? "Client NovaShop",
        total: meta.total ?? 35_000,
        currency: meta.currency ?? "XAF",
        status: (meta.status as string) ?? "paid",
        createdAt: date,
      };
    });
  }
}

