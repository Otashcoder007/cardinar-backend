import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CarModelEntity } from '../../entities/car-model.entity';
import { GetCarModelsQuery } from './get-car-models.query';

@QueryHandler(GetCarModelsQuery)
export class GetCarModelsHandler implements IQueryHandler<GetCarModelsQuery> {
  constructor(
    @InjectRepository(CarModelEntity)
    private readonly carModelRepository: Repository<CarModelEntity>,
  ) {}

  async execute() {
    const carModels = await this.carModelRepository.find({
      relations: {
        carMake: true,
      },

      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: 'Car models fetched successfully',

      carModels,
    };
  }
}
