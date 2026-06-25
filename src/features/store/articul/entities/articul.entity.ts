import type { Relation } from 'typeorm';
import { Entity, ManyToOne } from 'typeorm';
import { BaseModel } from '@/core/base-model/base-model';
import { ProductEntity } from '@/features/store/products/entities/product.entity';
import { CarModelEntity } from '@/features/store/car-models/entities/car-model.entity';

@Entity('articuls')
export class ArticulEntity extends BaseModel {
  @ManyToOne(() => ProductEntity, (product) => product.articuls, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  product: Relation<ProductEntity>;

  @ManyToOne(() => CarModelEntity, (carModel) => carModel.articuls, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  carModel: Relation<CarModelEntity>;
}
