import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { CustomModelEntity } from './entities/custom-model.entity';
import { CustomModelsController } from './custom-models.controller';
import { CreateCustomModelHandler } from './commands/create-custom-model/create-custom-model.handler';
import { GetCustomModelsHandler } from './queries/get-custom-models/get-custom-models.handler';

@Module({
  imports: [TypeOrmModule.forFeature([CustomModelEntity]), CqrsModule],

  controllers: [CustomModelsController],

  providers: [CreateCustomModelHandler, GetCustomModelsHandler],
})
export class CustomModelsModule {}
