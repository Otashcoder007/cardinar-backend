import type { Relation } from 'typeorm';
import { Entity, ManyToOne } from 'typeorm';
import { BaseModel } from '@/core/base-model/base-model';
import { ProductEntity } from '@/features/store/products/entities/product.entity';
import { ColorEntity } from '@/features/store/colors/entities/color.entity';

@Entity('product_colors')
export class ProductColorEntity extends BaseModel {
  @ManyToOne(() => ProductEntity, (product) => product.productColors, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  product: Relation<ProductEntity>;

  @ManyToOne(() => ColorEntity, (color) => color.productColors, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  color: Relation<ColorEntity>;
}
