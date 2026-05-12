import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { TrackEventDto } from "./dto/track-event.dto";

@Injectable()
export class TrackingService {
  constructor(private readonly prisma: PrismaService) {}

  async track(dto: TrackEventDto) {
    const row = await this.prisma.trackingEvent.create({
      data: {
        eventName: dto.event_name,
        sessionId: dto.session_id,
        sourceChannel: dto.source_channel,
        deviceType: dto.device_type,
        countryCode: dto.country_code,
        metadata: (dto.metadata as Prisma.InputJsonValue) ?? undefined,
      },
      select: { id: true, occurredAt: true },
    });
    return { ok: true, id: row.id, occurred_at: row.occurredAt };
  }
}

