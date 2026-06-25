import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CustomProductEntity } from '../../entities/custom-product.entity';
import { GetCustomProductsQuery } from './get-custom-products.query';

@QueryHandler(GetCustomProductsQuery)
export class GetCustomProductsHandler implements IQueryHandler<GetCustomProductsQuery> {
  constructor(
    @InjectRepository(CustomProductEntity)
    private readonly customProductRepository: Repository<CustomProductEntity>,
  ) {}

  async execute() {
    const customProducts = await this.customProductRepository.find({
      relations: {
        carMake: true,
        carModel: true,
        model: true,
      },

      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: 'Custom products fetched successfully',

      customProducts,
    };
  }
}
