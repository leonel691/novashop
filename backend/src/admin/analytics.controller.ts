import { Controller, Get, Query, Res } from "@nestjs/common";
import { ApiOkResponse, ApiTags } from "@nestjs/swagger";
import type { Response } from "express";
import { AdminService } from "./admin.service";
import { AdminAnalyticsQueryDto } from "./dto/admin-analytics.dto";

@ApiTags("admin-analytics")
@Controller("admin/analytics")
export class AdminAnalyticsController {
  constructor(private readonly admin: AdminService) {}

  @Get("overview")
  @ApiOkResponse({ description: "KPI overview admin" })
  overview(@Query() query: AdminAnalyticsQueryDto) {
    return this.admin.analyticsOverview(query);
  }

  @Get("funnel")
  @ApiOkResponse({ description: "Funnel admin" })
  funnel() {
    return this.admin.analyticsFunnel();
  }

  @Get("top-products")
  @ApiOkResponse({ description: "Top products admin" })
  topProducts() {
    return this.admin.topProducts();
  }

  @Get("export")
  async exportData(
    @Query("format") format: "csv" | "json" = "json",
    @Res() res: Response,
  ) {
    const data = {
      overview: await this.admin.analyticsOverview({}),
      funnel: await this.admin.analyticsFunnel(),
      topProducts: await this.admin.topProducts(),
    };
    if (format === "csv") {
      const csv = [
        "metric,value",
        `visitors,${data.overview.visitors}`,
        `purchases,${data.overview.purchases}`,
        `conversionRate,${data.overview.conversionRate}`,
        `revenue,${data.overview.revenue}`,
      ].join("\n");
      res.setHeader("content-type", "text/csv; charset=utf-8");
      return res.send(csv);
    }
    return res.json(data);
  }
}

