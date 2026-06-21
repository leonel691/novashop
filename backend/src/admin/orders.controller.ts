import { Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiTags } from "@nestjs/swagger";
import { AdminService } from "./admin.service";

@ApiTags("admin-orders")
@Controller("admin/orders")
export class AdminOrdersController {
  constructor(private readonly admin: AdminService) {}

  @Get()
  @ApiOkResponse({ description: "Commandes dérivées des événements order_completed" })
  list() {
    return this.admin.listOrdersFromTracking();
  }
}
