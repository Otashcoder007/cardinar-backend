import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateSocialLinkDto } from './dto/create-social-link.dto';
import { CreateSocialLinkCommand } from './commands/create-social-link/create-social-link.command';
import { Roles } from '@/features/authentication/auth/decorators/roles.decorator';
import { JwtAuthGuard } from '@/features/authentication/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/features/authentication/auth/guards/roles.guard';
import { UserRole } from '@/core/enums/user-role.enum';
import { GetSocialLinksQuery } from '@/features/store/social-links/query/get-social-links/get-social-links.query';

@ApiTags('Social Links')
@Controller('social-links')
export class SocialLinksController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiOperation({
    summary: 'Create social link',
  })
  create(
    @Body()
    dto: CreateSocialLinkDto,
  ) {
    return this.commandBus.execute(new CreateSocialLinkCommand(dto));
  }

  @Get()
  @ApiOperation({
    summary: 'Get social links',
  })
  getAll() {
    return this.queryBus.execute(new GetSocialLinksQuery());
  }
}
