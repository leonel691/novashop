import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsIn, IsOptional, IsString } from "class-validator";

export class AdminAnalyticsQueryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  from?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  to?: string;

  @ApiPropertyOptional({ enum: ["direct", "seo", "social", "email", "ads"] })
  @IsOptional()
  @IsIn(["direct", "seo", "social", "email", "ads"])
  channel?: string;

  @ApiPropertyOptional({ enum: ["mobile", "desktop", "tablet"] })
  @IsOptional()
  @IsIn(["mobile", "desktop", "tablet"])
  device?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  country?: string;
}

