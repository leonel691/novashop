import { Module } from "@nestjs/common";
import { AdminAnalyticsController } from "./analytics.controller";
import { AdminProductsController } from "./products.controller";
import { AdminStockController } from "./stock.controller";
import { AdminService } from "./admin.service";

@Module({
  controllers: [AdminAnalyticsController, AdminProductsController, AdminStockController],
  providers: [AdminService],
})
export class AdminModule {}

