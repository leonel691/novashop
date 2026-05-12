import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsIn, IsObject, IsOptional, IsString, MaxLength } from "class-validator";

const allowed = [
  "page_view",
  "product_view",
  "add_to_cart",
  "checkout_started",
  "payment_succeeded",
  "order_completed",
] as const;

export class TrackEventDto {
  @ApiProperty({ enum: allowed })
  @IsIn(allowed)
  event_name!: (typeof allowed)[number];

  @ApiProperty()
  @IsString()
  @MaxLength(120)
  session_id!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  source_channel?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  device_type?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  country_code?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;
}

