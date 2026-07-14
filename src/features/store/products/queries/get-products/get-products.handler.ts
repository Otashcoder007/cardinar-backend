import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductEntity } from '../../entities/product.entity';
import { GetProductsQuery } from './get-products.query';

@QueryHandler(GetProductsQuery)
export class GetProductsHandler implements IQueryHandler<GetProductsQuery> {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
  ) {}

  async execute(query: GetProductsQuery) {
    const { page = 1, limit = 10, search, categoryId, premium, colorId } = query.query;

    const queryBuilder = this.productRepository.createQueryBuilder('product');

    queryBuilder.leftJoinAndSelect('product.images', 'images');

    queryBuilder.leftJoinAndSelect('product.category', 'category');

    queryBuilder.leftJoinAndSelect('product.productColors', 'productColors');

    queryBuilder.leftJoinAndSelect('productColors.color', 'color');

    if (search) {
      queryBuilder.andWhere('LOWER(product.title) LIKE LOWER(:search)', {
        search: `%${search}%`,
      });
    }

    if (categoryId) {
      queryBuilder.andWhere('category.id = :categoryId', {
        categoryId,
      });
    }

    if (colorId) {
      queryBuilder.andWhere('color.id = :colorId', {
        colorId,
      });
    }

    if (premium === 'true') {
      queryBuilder.andWhere('product.isPremium = true');
    }

    queryBuilder.orderBy('product.createdAt', 'DESC');

    queryBuilder.skip((page - 1) * limit);

    queryBuilder.take(limit);

    const [products, total] = await queryBuilder.getManyAndCount();

    return {
      message: 'Products fetched successfully',

      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },

      products,
    };
  }
}
