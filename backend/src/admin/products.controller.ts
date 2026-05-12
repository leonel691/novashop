import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { ApiCreatedResponse, ApiOkResponse, ApiTags } from "@nestjs/swagger";
import { AdminService } from "./admin.service";
import { CreateAdminProductDto, UpdateAdminProductDto } from "./dto/create-product.dto";

@ApiTags("admin-products")
@Controller("admin/products")
export class AdminProductsController {
  constructor(private readonly admin: AdminService) {}

  @Get()
  @ApiOkResponse({ description: "Liste admin des produits" })
  list() {
    return this.admin.listAdminProducts();
  }

  @Post()
  @ApiCreatedResponse({ description: "Créer produit admin" })
  create(@Body() body: CreateAdminProductDto) {
    return this.admin.createAdminProduct(body);
  }

  @Patch(":id")
  @ApiOkResponse({ description: "Mettre à jour produit admin" })
  update(@Param("id") id: string, @Body() body: UpdateAdminProductDto) {
    return this.admin.updateAdminProduct(id, body);
  }
}

