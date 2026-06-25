import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateColorDto } from './dto/create-color.dto';
import { CreateColorCommand } from './commands/create-color/create-color.command';
import { GetColorsQuery } from './queries/get-colors/get-colors.query';
import { Roles } from '@/features/authentication/auth/decorators/roles.decorator';
import { JwtAuthGuard } from '@/features/authentication/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/features/authentication/auth/guards/roles.guard';
import { UserRole } from '@/core/enums/user-role.enum';

@ApiTags('Colors')
@Controller('colors')
export class ColorsController {
  constructor(
    private readonly commandBus: CommandBus,

    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({
    summary: 'Create color',
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(
    @Body()
    dto: CreateColorDto,
  ) {
    return this.commandBus.execute(new CreateColorCommand(dto));
  }

  @Get()
  @ApiOperation({
    summary: 'Get colors',
  })
  getAll() {
    return this.queryBus.execute(new GetColorsQuery());
  }
}
