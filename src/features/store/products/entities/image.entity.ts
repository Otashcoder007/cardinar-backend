import type { Relation } from 'typeorm';
import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseModel } from '@/core/base-model/base-model';
import { ProductEntity } from '@/features/store/products/entities/product.entity';

@Entity('images')
export class ImageEntity extends BaseModel {
  @Column()
  image: string;

  @Column({
    default: 0,
  })
  position: number;

  @ManyToOne(() => ProductEntity, (product) => product.images, {
    onDelete: 'CASCADE',
  })
  product: Relation<ProductEntity>;
}
