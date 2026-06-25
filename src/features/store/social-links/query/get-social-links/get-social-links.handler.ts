import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GetSocialLinksQuery } from './get-social-links.query';
import { SocialLinkEntity } from '@/features/store/social-links/entites/social-link.entity';

@QueryHandler(GetSocialLinksQuery)
export class GetSocialLinksHandler implements IQueryHandler<GetSocialLinksQuery> {
  constructor(
    @InjectRepository(SocialLinkEntity)
    private readonly socialLinkRepository: Repository<SocialLinkEntity>,
  ) {}

  async execute() {
    const socialLinks = await this.socialLinkRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: 'Social links fetched successfully',

      socialLinks,
    };
  }
}
