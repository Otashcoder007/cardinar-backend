import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GetStaticInfoQuery } from './get-static-info.query';
import { StaticInfoEntity } from '@/features/store/static-info/entites/static-info.entity';

@QueryHandler(GetStaticInfoQuery)
export class GetStaticInfoHandler implements IQueryHandler<GetStaticInfoQuery> {
  constructor(
    @InjectRepository(StaticInfoEntity)
    private readonly staticInfoRepository: Repository<StaticInfoEntity>,
  ) {}

  async execute() {
    const staticInfo = await this.staticInfoRepository.findOne({
      where: {},
    });

    return {
      message: 'Static info fetched successfully',

      staticInfo,
    };
  }
}
