import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductColorEntity } from '../../entities/product-color.entity';
import { GetProductColorsQuery } from './get-product-colors.query';

@QueryHandler(GetProductColorsQuery)
export class GetProductColorsHandler implements IQueryHandler<GetProductColorsQuery> {
  constructor(
    @InjectRepository(ProductColorEntity)
    private readonly productColorRepository: Repository<ProductColorEntity>,
  ) {}

  async execute() {
    const productColors = await this.productColorRepository.find({
      relations: {
        product: {
          images: true,
          category: true,
        },

        color: true,
      },

      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: 'Product colors fetched successfully',

      productColors,
    };
  }
}
