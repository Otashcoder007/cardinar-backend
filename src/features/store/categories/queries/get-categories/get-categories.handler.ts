import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { CategoryEntity } from '../../entities/category.entity';

import { GetCategoriesQuery } from './get-categories.query';

@QueryHandler(GetCategoriesQuery)
export class GetCategoriesHandler implements IQueryHandler<GetCategoriesQuery> {
  constructor(
    @InjectRepository(CategoryEntity)
    private readonly categoryRepository: Repository<CategoryEntity>,
  ) {}

  async execute() {
    const categories = await this.categoryRepository.find({
      relations: {
        products: true,
      },

      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: 'Categories fetched successfully',

      categories,
    };
  }
}
