import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsInt, IsOptional, IsString, Max, Min } from "class-validator";
import { Type } from "class-transformer";

export class ListProductsDto {
  @ApiPropertyOptional({ description: "Recherche texte" })
  @IsOptional()
  @IsString()
  q?: string;

  @ApiPropertyOptional({ description: "Slug catégorie" })
  @IsOptional()
  @IsString()
  category?: string;

  @ApiPropertyOptional({ default: 24 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 24;
}

