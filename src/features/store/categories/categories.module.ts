import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { CategoryEntity } from './entities/category.entity';
import { ProductEntity } from '../products/entities/product.entity';
import { CategoriesController } from './categories.controller';
import { CreateCategoryHandler } from './commands/create-category/create-category.handler';
import { GetCategoriesHandler } from './queries/get-categories/get-categories.handler';

@Module({
  imports: [TypeOrmModule.forFeature([CategoryEntity, ProductEntity]), CqrsModule],
  controllers: [CategoriesController],
  providers: [CreateCategoryHandler, GetCategoriesHandler],
})
export class CategoriesModule {}
