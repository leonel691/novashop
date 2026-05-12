import { Body, Controller, Post } from "@nestjs/common";
import { ApiCreatedResponse, ApiTags } from "@nestjs/swagger";
import { TrackEventDto } from "./dto/track-event.dto";
import { TrackingService } from "./tracking.service";

@ApiTags("analytics")
@Controller("tracking/events")
export class TrackingController {
  constructor(private readonly tracking: TrackingService) {}

  @Post()
  @ApiCreatedResponse({ description: "Ingestion événement tracking (MVP)" })
  async create(@Body() body: TrackEventDto) {
    return this.tracking.track(body);
  }
}

