import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CarMakeEntity } from '../../entities/car-make.entity';
import { GetCarMakesQuery } from './get-car-makes.query';

@QueryHandler(GetCarMakesQuery)
export class GetCarMakesHandler implements IQueryHandler<GetCarMakesQuery> {
  constructor(
    @InjectRepository(CarMakeEntity)
    private readonly carMakeRepository: Repository<CarMakeEntity>,
  ) {}

  async execute() {
    const carMakes = await this.carMakeRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: 'Car makes fetched successfully',

      carMakes,
    };
  }
}
