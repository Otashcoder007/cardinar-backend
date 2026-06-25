import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MaterialEntity } from '../../entities/material.entity';
import { GetMaterialsQuery } from './get-materials.query';

@QueryHandler(GetMaterialsQuery)
export class GetMaterialsHandler implements IQueryHandler<GetMaterialsQuery> {
  constructor(
    @InjectRepository(MaterialEntity)
    private readonly materialRepository: Repository<MaterialEntity>,
  ) {}

  async execute() {
    const materials = await this.materialRepository.find({
      order: { createdAt: 'DESC' },
    });

    return {
      message: 'Materials fetched successfully',
      materials,
    };
  }
}
