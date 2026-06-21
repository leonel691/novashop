import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as jwt from "jsonwebtoken";
import { PrismaService } from "../prisma/prisma.service";

type SupabaseAccessPayload = jwt.JwtPayload & {
  sub: string;
  email?: string;
  user_metadata?: { full_name?: string };
};

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {}

  verifySupabaseAccessToken(token: string): SupabaseAccessPayload {
    const secret = this.config.get<string>("SUPABASE_JWT_SECRET");
    if (!secret) {
      throw new UnauthorizedException("SUPABASE_JWT_SECRET non configuré sur l’API.");
    }
    try {
      const decoded = jwt.verify(token, secret, {
        algorithms: ["HS256"],
      }) as SupabaseAccessPayload;
      if (!decoded.sub) {
        throw new UnauthorizedException("Jeton invalide (sub manquant).");
      }
      return decoded;
    } catch {
      throw new UnauthorizedException("Jeton d’accès invalide ou expiré.");
    }
  }

  async findBySupabaseAccessToken(accessToken: string) {
    const payload = this.verifySupabaseAccessToken(accessToken);
    const user = await this.prisma.appUser.findUnique({
      where: { supabaseUserId: payload.sub },
    });
    if (!user) throw new NotFoundException("USER_NOT_FOUND");
    return user;
  }

  async syncFromSupabaseAccessToken(accessToken: string) {
    const payload = this.verifySupabaseAccessToken(accessToken);
    const email = (payload.email ?? "").trim();
    const metaName = payload.user_metadata?.full_name;
    const fullName =
      typeof metaName === "string" ? metaName.trim() || null : undefined;

    const now = new Date();

    return this.prisma.appUser.upsert({
      where: { supabaseUserId: payload.sub },
      create: {
        supabaseUserId: payload.sub,
        email: email || `user+${payload.sub.slice(0, 8)}@pending.local`,
        fullName: fullName ?? null,
        lastLoginAt: now,
      },
      update: {
        ...(email ? { email } : {}),
        ...(fullName !== undefined ? { fullName } : {}),
        lastLoginAt: now,
      },
    });
  }

  async deleteAccount(accessToken: string) {
    const payload = this.verifySupabaseAccessToken(accessToken);
    const deletedAuth = await this.deleteSupabaseAuthUser(payload.sub);

    await this.prisma.appUser.deleteMany({
      where: { supabaseUserId: payload.sub },
    });

    return {
      ok: true,
      deletedFromAuth: deletedAuth,
    };
  }

  private async deleteSupabaseAuthUser(supabaseUserId: string): Promise<boolean> {
    const url = this.config.get<string>("SUPABASE_URL")?.replace(/\/$/, "");
    const serviceKey = this.config.get<string>("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !serviceKey) return false;

    try {
      const res = await fetch(`${url}/auth/v1/admin/users/${supabaseUserId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${serviceKey}`,
          apikey: serviceKey,
        },
      });
      if (!res.ok && res.status !== 404) {
        throw new InternalServerErrorException(
          "Impossible de supprimer le compte Supabase Auth.",
        );
      }
      return true;
    } catch (e) {
      if (e instanceof InternalServerErrorException) throw e;
      return false;
    }
  }
}
