import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { BannerEntity } from './entities/banner.entity';
import { BannersController } from './banners.controller';
import { CreateBannerHandler } from './commands/create-banner/create-banner.handler';
import { GetBannersHandler } from './queries/get-banners/get-banners.handler';

@Module({
  imports: [TypeOrmModule.forFeature([BannerEntity]), CqrsModule],
  controllers: [BannersController],
  providers: [CreateBannerHandler, GetBannersHandler],
})
export class BannersModule {}
