import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderEntity } from '../../entities/order.entity';
import { OrderItemEntity } from '../../entities/order-item.entity';
import { CreateOrderCommand } from './create-order.command';

@CommandHandler(CreateOrderCommand)
export class CreateOrderHandler implements ICommandHandler<CreateOrderCommand> {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly orderRepository: Repository<OrderEntity>,

    @InjectRepository(OrderItemEntity)
    private readonly orderItemRepository: Repository<OrderItemEntity>,
  ) {}

  async execute(command: CreateOrderCommand) {
    const { dto, userId } = command;

    const order = this.orderRepository.create({
      user: userId ? { id: userId } : undefined,

      branch: {
        id: dto.branchId,
      },

      fullName: dto.fullName,

      phoneNumber: dto.phoneNumber,

      email: dto.email,

      delivery: dto.delivery,

      paymentMethod: dto.paymentMethod,
    });

    const savedOrder = await this.orderRepository.save(order);

    const items = dto.items.map((item) =>
      this.orderItemRepository.create({
        order: {
          id: savedOrder.id,
        },

        product: {
          id: item.productId,
        },

        articul: {
          id: item.articulId,
        },

        quantity: item.quantity,
      }),
    );

    await this.orderItemRepository.save(items);

    return {
      message: 'Order created successfully',

      orderId: savedOrder.id,
    };
  }
}
