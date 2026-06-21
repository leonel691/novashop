import { Module } from "@nestjs/common";
import { AdminAnalyticsController } from "./analytics.controller";
import { AdminCategoriesController } from "./categories.controller";
import { AdminClientsController } from "./clients.controller";
import { AdminOrdersController } from "./orders.controller";
import { AdminProductsController } from "./products.controller";
import { AdminStockController } from "./stock.controller";
import { AdminService } from "./admin.service";

@Module({
  controllers: [
    AdminAnalyticsController,
    AdminCategoriesController,
    AdminClientsController,
    AdminOrdersController,
    AdminProductsController,
    AdminStockController,
  ],
  providers: [AdminService],
})
export class AdminModule {}

