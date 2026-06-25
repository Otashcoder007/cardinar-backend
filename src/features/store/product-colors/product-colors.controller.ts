import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateProductColorDto } from './dto/create-product-color.dto';
import { CreateProductColorCommand } from './commands/create-product-color/create-product-color.command';
import { GetProductColorsQuery } from './queries/get-product-colors/get-product-colors.query';
import { Roles } from '@/features/authentication/auth/decorators/roles.decorator';
import { JwtAuthGuard } from '@/features/authentication/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/features/authentication/auth/guards/roles.guard';
import { UserRole } from '@/core/enums/user-role.enum';

@ApiTags('Product Colors')
@Controller('product-colors')
export class ProductColorsController {
  constructor(
    private readonly commandBus: CommandBus,

    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({
    summary: 'Connect product to color',
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(
    @Body()
    dto: CreateProductColorDto,
  ) {
    return this.commandBus.execute(new CreateProductColorCommand(dto));
  }

  @Get()
  @ApiOperation({
    summary: 'Get product colors',
  })
  getAll() {
    return this.queryBus.execute(new GetProductColorsQuery());
  }
}
