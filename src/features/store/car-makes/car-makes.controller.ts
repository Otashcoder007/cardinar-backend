import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateCarMakeDto } from './dto/create-car-make.dto';
import { CreateCarMakeCommand } from './commands/create-car-make/create-car-make.command';
import { GetCarMakesQuery } from './queries/get-car-makes/get-car-makes.query';
import { Roles } from '@/features/authentication/auth/decorators/roles.decorator';
import { JwtAuthGuard } from '@/features/authentication/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/features/authentication/auth/guards/roles.guard';
import { UserRole } from '@/core/enums/user-role.enum';

@ApiTags('Car Makes')
@Controller('car-makes')
export class CarMakesController {
  constructor(
    private readonly commandBus: CommandBus,

    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({
    summary: 'Create car make',
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(
    @Body()
    dto: CreateCarMakeDto,
  ) {
    return this.commandBus.execute(new CreateCarMakeCommand(dto));
  }

  @Get()
  @ApiOperation({
    summary: 'Get car makes',
  })
  getAll() {
    return this.queryBus.execute(new GetCarMakesQuery());
  }
}
