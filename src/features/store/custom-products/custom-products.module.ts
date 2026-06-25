import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { CustomProductEntity } from './entities/custom-product.entity';
import { CarMakeEntity } from '../car-makes/entities/car-make.entity';
import { CarModelEntity } from '../car-models/entities/car-model.entity';
import { CustomModelEntity } from '../custom-models/entities/custom-model.entity';
import { CustomProductsController } from './custom-products.controller';
import { CreateCustomProductHandler } from './commands/create-custom-product/create-custom-product.handler';
import { GetCustomProductsHandler } from './queries/get-custom-products/get-custom-products.handler';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CustomProductEntity,
      CarMakeEntity,
      CarModelEntity,
      CustomModelEntity,
    ]),

    CqrsModule,
  ],

  controllers: [CustomProductsController],

  providers: [CreateCustomProductHandler, GetCustomProductsHandler],
})
export class CustomProductsModule {}
