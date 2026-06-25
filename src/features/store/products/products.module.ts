import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { ProductEntity } from './entities/product.entity';
import { ImageEntity } from './entities/image.entity';
import { ProductsController } from './products.controller';
import { CreateProductHandler } from './commands/create-product/create-product.handler';
import { GetProductsHandler } from '@/features/store/products/queries/get-products/get-products.handler';
import { GetProductHandler } from '@/features/store/products/queries/get-product/get-product.handler';

@Module({
  imports: [TypeOrmModule.forFeature([ProductEntity, ImageEntity]), CqrsModule],

  controllers: [ProductsController],

  providers: [CreateProductHandler, GetProductHandler, GetProductsHandler],
})
export class ProductsModule {}
