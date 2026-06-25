import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateMaterialDto } from './dto/create-material.dto';
import { CreateMaterialCommand } from './commands/create-material/create-material.command';
import { GetMaterialsQuery } from './queries/get-materials/get-materials.query';
import { Roles } from '@/features/authentication/auth/decorators/roles.decorator';
import { JwtAuthGuard } from '@/features/authentication/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/features/authentication/auth/guards/roles.guard';
import { UserRole } from '@/core/enums/user-role.enum';

@ApiTags('Materials')
@Controller('materials')
export class MaterialsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Create material' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(@Body() dto: CreateMaterialDto) {
    return this.commandBus.execute(new CreateMaterialCommand(dto));
  }

  @Get()
  @ApiOperation({ summary: 'Get materials' })
  getAll() {
    return this.queryBus.execute(new GetMaterialsQuery());
  }
}
