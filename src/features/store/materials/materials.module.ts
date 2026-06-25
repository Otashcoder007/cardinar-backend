import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { MaterialEntity } from './entities/material.entity';
import { MaterialsController } from './materials.controller';
import { CreateMaterialHandler } from './commands/create-material/create-material.handler';
import { GetMaterialsHandler } from './queries/get-materials/get-materials.handler';

@Module({
  imports: [TypeOrmModule.forFeature([MaterialEntity]), CqrsModule],
  controllers: [MaterialsController],
  providers: [CreateMaterialHandler, GetMaterialsHandler],
})
export class MaterialsModule {}
