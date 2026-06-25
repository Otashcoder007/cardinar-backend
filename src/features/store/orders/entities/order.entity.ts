import type { Relation } from 'typeorm';
import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { OrderItemEntity } from './order-item.entity';
import { BaseModel } from '@/core/base-model/base-model';
import { User } from '@/features/authentication/auth/entities/user.entity';
import { BranchEntity } from '@/features/store/branches/entities/branch.entity';
import { PaymentMethodEnum } from '@/core/enums/payment-method.enum';
import { OrderStatusEnum } from '@/core/enums/order-status.enum';

@Entity('orders')
export class OrderEntity extends BaseModel {
  @ManyToOne(() => User, {
    nullable: true,
  })
  user?: User;

  @ManyToOne(() => BranchEntity, {
    nullable: false,
  })
  branch: BranchEntity;

  @Column()
  fullName: string;

  @Column()
  phoneNumber: string;

  @Column({
    nullable: true,
  })
  email?: string;

  @Column()
  delivery: boolean;

  @Column({
    type: 'enum',
    enum: PaymentMethodEnum,
  })
  paymentMethod: PaymentMethodEnum;

  @Column({
    type: 'enum',
    enum: OrderStatusEnum,
    default: OrderStatusEnum.PROCESSING,
  })
  status: OrderStatusEnum;

  @OneToMany(() => OrderItemEntity, (i) => i.order, {
    cascade: true,
  })
  items: Relation<OrderItemEntity[]>;
}
