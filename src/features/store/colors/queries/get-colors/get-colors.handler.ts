import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ColorEntity } from '../../entities/color.entity';
import { GetColorsQuery } from './get-colors.query';

@QueryHandler(GetColorsQuery)
export class GetColorsHandler implements IQueryHandler<GetColorsQuery> {
  constructor(
    @InjectRepository(ColorEntity)
    private readonly colorRepository: Repository<ColorEntity>,
  ) {}

  async execute() {
    const colors = await this.colorRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: 'Colors fetched successfully',

      colors,
    };
  }
}
