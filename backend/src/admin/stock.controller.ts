import { Body, Controller, Param, Patch } from "@nestjs/common";
import { ApiOkResponse, ApiTags } from "@nestjs/swagger";
import { AdminService } from "./admin.service";
import { UpdateStockDto } from "./dto/update-stock.dto";

@ApiTags("admin-stock")
@Controller("admin/stock")
export class AdminStockController {
  constructor(private readonly admin: AdminService) {}

  @Patch(":variantId")
  @ApiOkResponse({ description: "Ajuster stock d'un variant (+/- delta)" })
  update(@Param("variantId") variantId: string, @Body() body: UpdateStockDto) {
    return this.admin.updateStock(variantId, body.delta);
  }
}

