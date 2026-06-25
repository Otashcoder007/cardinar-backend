import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { OrderEntity } from './entities/order.entity';
import { OrderItemEntity } from './entities/order-item.entity';
import { BranchEntity } from '../branches/entities/branch.entity';
import { ProductEntity } from '../products/entities/product.entity';
import { ArticulEntity } from '../articul/entities/articul.entity';
import { OrdersController } from './orders.controller';
import { CreateOrderHandler } from './commands/create-order/create-order.handler';
import { GetOrdersHandler } from './queries/get-orders/get-orders.handler';
import { GetOrderHandler } from './queries/get-order/get-order.handler';
import { User } from '@/features/authentication/auth/entities/user.entity';
import { UpdateOrderStatusHandler } from '@/features/store/orders/commands/update-order-status/update-order-status.handler';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      OrderEntity,
      OrderItemEntity,
      User,
      BranchEntity,
      ProductEntity,
      ArticulEntity,
    ]),

    CqrsModule,
  ],

  controllers: [OrdersController],

  providers: [
    CreateOrderHandler,
    GetOrdersHandler,
    GetOrderHandler,
    UpdateOrderStatusHandler,
  ],
})
export class OrdersModule {}
