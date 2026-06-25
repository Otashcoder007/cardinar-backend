import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { FilesInterceptor } from '@nestjs/platform-express';
import { CreateProductDto } from './dto/create-product.dto';
import { CreateProductCommand } from './commands/create-product/create-product.command';
import { Roles } from '@/features/authentication/auth/decorators/roles.decorator';
import { JwtAuthGuard } from '@/features/authentication/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/features/authentication/auth/guards/roles.guard';
import { multerOptions } from '@/config/multer.config';
import { UserRole } from '@/core/enums/user-role.enum';
import { GetProductsQuery } from '@/features/store/products/queries/get-products/get-products.query';
import { PaginationDto } from '@/features/store/products/dto/pagination.dto';
import { GetProductQuery } from './queries/get-product/get-product.query';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({
    summary: 'Create product',
  })
  @ApiBearerAuth()
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',

      properties: {
        title: {
          type: 'string',
        },

        price: {
          type: 'number',
        },

        description: {
          type: 'string',
        },

        isPremium: {
          type: 'boolean',
        },

        categoryId: {
          type: 'number',
        },

        images: {
          type: 'array',

          items: {
            type: 'string',
            format: 'binary',
          },
        },
      },
    },
  })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @UseInterceptors(FilesInterceptor('images', 10, multerOptions('products')))
  create(
    @Body()
    dto: CreateProductDto,

    @UploadedFiles()
    files: Express.Multer.File[],
  ) {
    return this.commandBus.execute(new CreateProductCommand(dto, files));
  }

  @Get()
  @ApiOperation({
    summary: 'Get all products',
  })
  getAll(
    @Query()
    query: PaginationDto,
  ) {
    return this.queryBus.execute(new GetProductsQuery(query));
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get one product',
  })
  getOne(
    @Param('id')
    id: string,
  ) {
    return this.queryBus.execute(new GetProductQuery(+id));
  }
}
