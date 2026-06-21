import { Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiTags } from "@nestjs/swagger";
import { AdminService } from "./admin.service";

@ApiTags("admin-clients")
@Controller("admin/clients")
export class AdminClientsController {
  constructor(private readonly admin: AdminService) {}

  @Get()
  @ApiOkResponse({ description: "Liste des clients (AppUser)" })
  list() {
    return this.admin.listClients();
  }
}
