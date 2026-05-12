import { Controller, Get, Param, Query } from "@nestjs/common";
import { ApiOkResponse, ApiTags } from "@nestjs/swagger";
import { ListProductsDto } from "./dto/list-products.dto";
import { ProductsService } from "./products.service";

@ApiTags("catalog")
@Controller("products")
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  @ApiOkResponse({ description: "Liste produits (MVP)" })
  async list(@Query() query: ListProductsDto) {
    return this.products.list(query);
  }

  @Get(":slug")
  @ApiOkResponse({ description: "Détail produit par slug (MVP)" })
  async bySlug(@Param("slug") slug: string) {
    return this.products.bySlug(slug);
  }
}

