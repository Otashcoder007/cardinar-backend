import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateCategoryDto } from './dto/create-category.dto';
import { CreateCategoryCommand } from './commands/create-category/create-category.command';
import { GetCategoriesQuery } from './queries/get-categories/get-categories.query';
import { Roles } from '@/features/authentication/auth/decorators/roles.decorator';
import { JwtAuthGuard } from '@/features/authentication/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/features/authentication/auth/guards/roles.guard';
import { UserRole } from '@/core/enums/user-role.enum';

@ApiTags('Categories')
@Controller('categories')
export class CategoriesController {
  constructor(
    private readonly commandBus: CommandBus,

    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({
    summary: 'Create category',
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(
    @Body()
    dto: CreateCategoryDto,
  ) {
    return this.commandBus.execute(new CreateCategoryCommand(dto));
  }

  @Get()
  @ApiOperation({
    summary: 'Get categories',
  })
  getAll() {
    return this.queryBus.execute(new GetCategoriesQuery());
  }
}
