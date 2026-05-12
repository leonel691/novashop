import { ApiProperty } from "@nestjs/swagger";
import { IsInt } from "class-validator";

export class UpdateStockDto {
  @ApiProperty({ description: "Variation du stock (+/-)" })
  @IsInt()
  delta!: number;
}

