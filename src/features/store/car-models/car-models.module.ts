import { CreateCarModelHandler } from './commands/create-car-model/create-car-model.handler';
import { GetCarModelsHandler } from './queries/get-car-models/get-car-models.handler';
import { CarMakeEntity } from '../car-makes/entities/car-make.entity';
import { CarModelsController } from './car-models.controller';
import { CarModelEntity } from './entities/car-model.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { Module } from '@nestjs/common';

@Module({
  imports: [TypeOrmModule.forFeature([CarModelEntity, CarMakeEntity]), CqrsModule],

  controllers: [CarModelsController],

  providers: [CreateCarModelHandler, GetCarModelsHandler],
})
export class CarModelsModule {}
