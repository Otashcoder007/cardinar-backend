import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { ProductColorEntity } from './entities/product-color.entity';
import { ProductEntity } from '../products/entities/product.entity';
import { ColorEntity } from '../colors/entities/color.entity';
import { ProductColorsController } from './product-colors.controller';
import { CreateProductColorHandler } from './commands/create-product-color/create-product-color.handler';
import { GetProductColorsHandler } from './queries/get-product-colors/get-product-colors.handler';

@Module({
  imports: [
    TypeOrmModule.forFeature([ProductColorEntity, ProductEntity, ColorEntity]),
    CqrsModule,
  ],

  controllers: [ProductColorsController],

  providers: [CreateProductColorHandler, GetProductColorsHandler],
})
export class ProductColorsModule {}
