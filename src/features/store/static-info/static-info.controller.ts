import { Body, Controller, Get, Put, UseGuards } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UpsertStaticInfoDto } from './dto/upsert-static-info.dto';
import { UpsertStaticInfoCommand } from './commands/upsert-static-info/upsert-static-info.command';
import { GetStaticInfoQuery } from './queries/get-static-info/get-static-info.query';
import { JwtAuthGuard } from '@/features/authentication/auth/guards/jwt-auth.guard';
import { Roles } from '@/features/authentication/auth/decorators/roles.decorator';
import { UserRole } from '@/core/enums/user-role.enum';
import { RolesGuard } from '@/features/authentication/auth/guards/roles.guard';

@ApiTags('Static Info')
@Controller('static-info')
export class StaticInfoController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Put()
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiOperation({
    summary: 'Create or update static info',
  })
  upsert(
    @Body()
    dto: UpsertStaticInfoDto,
  ) {
    return this.commandBus.execute(new UpsertStaticInfoCommand(dto));
  }

  @Get()
  @ApiOperation({
    summary: 'Get static info',
  })
  get() {
    return this.queryBus.execute(new GetStaticInfoQuery());
  }
}
