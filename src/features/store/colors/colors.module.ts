import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { ColorEntity } from './entities/color.entity';
import { ColorsController } from './colors.controller';
import { CreateColorHandler } from './commands/create-color/create-color.handler';
import { GetColorsHandler } from './queries/get-colors/get-colors.handler';

@Module({
  imports: [TypeOrmModule.forFeature([ColorEntity]), CqrsModule],

  controllers: [ColorsController],

  providers: [CreateColorHandler, GetColorsHandler],
})
export class ColorsModule {}
