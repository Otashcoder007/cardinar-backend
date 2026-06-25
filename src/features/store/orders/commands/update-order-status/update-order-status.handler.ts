import { NotFoundException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderEntity } from '../../entities/order.entity';
import { UpdateOrderStatusCommand } from './update-order-status.command';

@CommandHandler(UpdateOrderStatusCommand)
export class UpdateOrderStatusHandler implements ICommandHandler<UpdateOrderStatusCommand> {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly orderRepository: Repository<OrderEntity>,
  ) {}

  async execute(command: UpdateOrderStatusCommand) {
    const order = await this.orderRepository.findOne({
      where: {
        id: command.orderId,
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    order.status = command.status;

    await this.orderRepository.save(order);

    return {
      message: 'Order status updated successfully',

      order,
    };
  }
}
