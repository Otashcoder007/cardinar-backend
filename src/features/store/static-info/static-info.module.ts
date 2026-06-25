import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { StaticInfoController } from './static-info.controller';
import { UpsertStaticInfoHandler } from './commands/upsert-static-info/upsert-static-info.handler';
import { GetStaticInfoHandler } from './queries/get-static-info/get-static-info.handler';
import { StaticInfoEntity } from '@/features/store/static-info/entites/static-info.entity';

@Module({
  imports: [TypeOrmModule.forFeature([StaticInfoEntity]), CqrsModule],

  controllers: [StaticInfoController],

  providers: [UpsertStaticInfoHandler, GetStaticInfoHandler],
})
export class StaticInfoModule {}
