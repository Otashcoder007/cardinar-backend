import { CreateArticulHandler } from './commands/create-articul/create-articul.handler';
import { GetArticulsHandler } from './queries/get-articuls/get-articuls.handler';
import { CarModelEntity } from '../car-models/entities/car-model.entity';
import { ProductEntity } from '../products/entities/product.entity';
import { ArticulEntity } from './entities/articul.entity';
import { ArticulController } from './articul.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { Module } from '@nestjs/common';

@Module({
  imports: [
    TypeOrmModule.forFeature([ArticulEntity, ProductEntity, CarModelEntity]),
    CqrsModule,
  ],

  controllers: [ArticulController],

  providers: [CreateArticulHandler, GetArticulsHandler],
})
export class ArticulModule {}
