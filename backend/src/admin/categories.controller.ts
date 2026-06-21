import { Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiTags } from "@nestjs/swagger";
import { AdminService } from "./admin.service";

@ApiTags("admin-categories")
@Controller("admin/categories")
export class AdminCategoriesController {
  constructor(private readonly admin: AdminService) {}

  @Get()
  @ApiOkResponse({ description: "Catégories catalogue" })
  list() {
    return this.admin.listCategories();
  }
}
