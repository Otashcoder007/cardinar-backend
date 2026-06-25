import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { SocialLinksController } from './social-links.controller';
import { CreateSocialLinkHandler } from './commands/create-social-link/create-social-link.handler';
import { SocialLinkEntity } from '@/features/store/social-links/entites/social-link.entity';
import { GetSocialLinksHandler } from '@/features/store/social-links/query/get-social-links/get-social-links.handler';

@Module({
  imports: [TypeOrmModule.forFeature([SocialLinkEntity]), CqrsModule],

  controllers: [SocialLinksController],

  providers: [CreateSocialLinkHandler, GetSocialLinksHandler],
})
export class SocialLinksModule {}
