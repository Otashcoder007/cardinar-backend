import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CustomModelEntity } from '../../entities/custom-model.entity';
import { GetCustomModelsQuery } from './get-custom-models.query';

@QueryHandler(GetCustomModelsQuery)
export class GetCustomModelsHandler implements IQueryHandler<GetCustomModelsQuery> {
  constructor(
    @InjectRepository(CustomModelEntity)
    private readonly customModelRepository: Repository<CustomModelEntity>,
  ) {}

  async execute() {
    const customModels = await this.customModelRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: 'Custom models fetched successfully',

      customModels,
    };
  }
}
