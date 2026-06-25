import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateCarModelDto } from './dto/create-car-model.dto';
import { CreateCarModelCommand } from './commands/create-car-model/create-car-model.command';
import { GetCarModelsQuery } from './queries/get-car-models/get-car-models.query';
import { Roles } from '@/features/authentication/auth/decorators/roles.decorator';
import { JwtAuthGuard } from '@/features/authentication/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/features/authentication/auth/guards/roles.guard';
import { UserRole } from '@/core/enums/user-role.enum';

@ApiTags('Car Models')
@Controller('car-models')
export class CarModelsController {
  constructor(
    private readonly commandBus: CommandBus,

    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({
    summary: 'Create car model',
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(
    @Body()
    dto: CreateCarModelDto,
  ) {
    return this.commandBus.execute(new CreateCarModelCommand(dto));
  }

  @Get()
  @ApiOperation({
    summary: 'Get car models',
  })
  getAll() {
    return this.queryBus.execute(new GetCarModelsQuery());
  }
}
