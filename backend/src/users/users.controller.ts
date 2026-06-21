import { Controller, Delete, Get, Headers, Post, UnauthorizedException } from "@nestjs/common";
import { ApiBearerAuth, ApiOkResponse, ApiTags } from "@nestjs/swagger";
import { UsersService } from "./users.service";

@ApiTags("users")
@Controller("users")
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get("me")
  @ApiBearerAuth()
  @ApiOkResponse({ description: "Profil client enregistré en base" })
  async me(@Headers("authorization") authorization?: string) {
    const token = this.extractBearer(authorization);
    const user = await this.users.findBySupabaseAccessToken(token);
    return this.toDto(user);
  }

  @Post("sync")
  @ApiBearerAuth()
  @ApiOkResponse({ description: "Crée ou met à jour le profil à partir du JWT Supabase" })
  async sync(@Headers("authorization") authorization?: string) {
    const token = this.extractBearer(authorization);
    const user = await this.users.syncFromSupabaseAccessToken(token);
    return this.toDto(user);
  }

  @Delete("me")
  @ApiBearerAuth()
  @ApiOkResponse({ description: "Supprime le profil en base et le compte Auth si configuré" })
  async deleteMe(@Headers("authorization") authorization?: string) {
    const token = this.extractBearer(authorization);
    return this.users.deleteAccount(token);
  }

  private toDto(user: {
    id: string;
    supabaseUserId: string;
    email: string;
    fullName: string | null;
    lastLoginAt: Date | null;
    createdAt: Date;
  }) {
    return {
      id: user.id,
      supabaseUserId: user.supabaseUserId,
      email: user.email,
      fullName: user.fullName,
      lastLoginAt: user.lastLoginAt,
      createdAt: user.createdAt,
    };
  }

  private extractBearer(authorization?: string): string {
    if (!authorization?.startsWith("Bearer ")) {
      throw new UnauthorizedException("En-tête Authorization: Bearer <token> requis.");
    }
    const token = authorization.slice("Bearer ".length).trim();
    if (!token) {
      throw new UnauthorizedException("Jeton manquant.");
    }
    return token;
  }
}
