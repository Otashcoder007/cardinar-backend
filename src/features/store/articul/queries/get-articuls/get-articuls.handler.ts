import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ArticulEntity } from '../../entities/articul.entity';
import { GetArticulsQuery } from './get-articuls.query';

@QueryHandler(GetArticulsQuery)
export class GetArticulsHandler implements IQueryHandler<GetArticulsQuery> {
  constructor(
    @InjectRepository(ArticulEntity)
    private readonly articulRepository: Repository<ArticulEntity>,
  ) {}

  async execute() {
    const articuls = await this.articulRepository.find({
      relations: {
        product: {
          images: true,
          category: true,
        },

        carModel: {
          carMake: true,
        },
      },

      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: 'Articuls fetched successfully',

      articuls,
    };
  }
}
