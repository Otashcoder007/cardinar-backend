import type { Relation } from 'typeorm';
import { Column, Entity, ManyToOne } from 'typeorm';
import { OrderEntity } from './order.entity';
import { BaseModel } from '@/core/base-model/base-model';
import { ProductEntity } from '@/features/store/products/entities/product.entity';
import { ArticulEntity } from '@/features/store/articul/entities/articul.entity';

@Entity('order_items')
export class OrderItemEntity extends BaseModel {
  @ManyToOne(() => OrderEntity, (order) => order.items, {
    onDelete: 'CASCADE',
  })
  order: Relation<OrderEntity>;

  @ManyToOne(() => ProductEntity, {
    nullable: false,
  })
  product: ProductEntity;

  @ManyToOne(() => ArticulEntity, {
    nullable: false,
  })
  articul: ArticulEntity;

  @Column({
    default: 1,
  })
  quantity: number;
}
