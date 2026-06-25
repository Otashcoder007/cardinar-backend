import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateArticulDto } from './dto/create-articul.dto';
import { CreateArticulCommand } from './commands/create-articul/create-articul.command';
import { GetArticulsQuery } from './queries/get-articuls/get-articuls.query';
import { Roles } from '@/features/authentication/auth/decorators/roles.decorator';
import { JwtAuthGuard } from '@/features/authentication/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/features/authentication/auth/guards/roles.guard';
import { UserRole } from '@/core/enums/user-role.enum';

@ApiTags('Articul')
@Controller('articul')
export class ArticulController {
  constructor(
    private readonly commandBus: CommandBus,

    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({
    summary: 'Connect product to car model',
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(
    @Body()
    dto: CreateArticulDto,
  ) {
    return this.commandBus.execute(new CreateArticulCommand(dto));
  }

  @Get()
  @ApiOperation({
    summary: 'Get articuls',
  })
  getAll() {
    return this.queryBus.execute(new GetArticulsQuery());
  }
}
