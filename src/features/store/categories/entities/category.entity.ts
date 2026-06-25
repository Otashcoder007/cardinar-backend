import { ProductEntity } from '@/features/store/products/entities/product.entity';
import { BaseModel } from '@/core/base-model/base-model';
import type { Relation } from 'typeorm';
import { Column, Entity, OneToMany } from 'typeorm';

@Entity('categories')
export class CategoryEntity extends BaseModel {
  @Column({
    unique: true,
    length: 128,
  })
  title: string;

  @OneToMany(() => ProductEntity, (product) => product.category)
  products: Relation<ProductEntity[]>;
}
