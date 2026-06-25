import {
  Body,
  Controller,
  Get,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateCustomProductDto } from './dto/create-custom-product.dto';
import { CreateCustomProductCommand } from './commands/create-custom-product/create-custom-product.command';
import { GetCustomProductsQuery } from './queries/get-custom-products/get-custom-products.query';
import { multerOptions } from '@/config/multer.config';

@ApiTags('Custom Products')
@Controller('custom-products')
export class CustomProductsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create custom product request',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',

      properties: {
        fullName: { type: 'string' },
        phoneNumber: { type: 'string' },
        email: { type: 'string' },
        carMakeId: { type: 'number' },
        carModelId: { type: 'number' },
        category: { type: 'string' },
        modelId: { type: 'number' },
        withLogo: { type: 'boolean' },

        image: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @UseInterceptors(FileInterceptor('image', multerOptions('custom-products')))
  create(
    @Body()
    dto: CreateCustomProductDto,

    @UploadedFile()
    file: Express.Multer.File,
  ) {
    return this.commandBus.execute(new CreateCustomProductCommand(dto, file));
  }

  @Get()
  @ApiOperation({
    summary: 'Get custom products',
  })
  getAll() {
    return this.queryBus.execute(new GetCustomProductsQuery());
  }
}
