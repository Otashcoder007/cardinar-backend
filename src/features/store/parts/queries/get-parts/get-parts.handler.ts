import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PartEntity } from '../../entities/part.entity';
import { GetPartsQuery } from './get-parts.query';

@QueryHandler(GetPartsQuery)
export class GetPartsHandler implements IQueryHandler<GetPartsQuery> {
  constructor(
    @InjectRepository(PartEntity)
    private readonly partRepository: Repository<PartEntity>,
  ) {}

  async execute() {
    const parts = await this.partRepository.find({
      relations: {
        material: true,
        color: true,
      },

      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: 'Parts fetched successfully',

      parts,
    };
  }
}
