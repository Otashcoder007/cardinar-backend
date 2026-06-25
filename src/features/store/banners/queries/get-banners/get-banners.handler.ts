import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BannerEntity } from '../../entities/banner.entity';
import { GetBannersQuery } from './get-banners.query';

@QueryHandler(GetBannersQuery)
export class GetBannersHandler implements IQueryHandler<GetBannersQuery> {
  constructor(
    @InjectRepository(BannerEntity)
    private readonly bannerRepository: Repository<BannerEntity>,
  ) {}

  async execute() {
    const banners = await this.bannerRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: 'Banners fetched successfully',
      banners,
    };
  }
}
