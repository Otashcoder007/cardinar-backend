import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { CarMakeEntity } from './entities/car-make.entity';
import { CarMakesController } from './car-makes.controller';
import { CreateCarMakeHandler } from './commands/create-car-make/create-car-make.handler';
import { GetCarMakesHandler } from './queries/get-car-makes/get-car-makes.handler';

@Module({
  imports: [TypeOrmModule.forFeature([CarMakeEntity]), CqrsModule],

  controllers: [CarMakesController],

  providers: [CreateCarMakeHandler, GetCarMakesHandler],
})
export class CarMakesModule {}
