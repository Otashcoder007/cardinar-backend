import { CreatePartHandler } from './commands/create-part/create-part.handler';
import { GetPartsHandler } from './queries/get-parts/get-parts.handler';
import { MaterialEntity } from '../materials/entities/material.entity';
import { ColorEntity } from '../colors/entities/color.entity';
import { PartsController } from './parts.controller';
import { PartEntity } from './entities/part.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { Module } from '@nestjs/common';

@Module({
  imports: [
    TypeOrmModule.forFeature([PartEntity, MaterialEntity, ColorEntity]),
    CqrsModule,
  ],

  controllers: [PartsController],

  providers: [CreatePartHandler, GetPartsHandler],
})
export class PartsModule {}
