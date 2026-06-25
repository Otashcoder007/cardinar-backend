import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderEntity } from '../../entities/order.entity';
import { GetOrdersQuery } from './get-orders.query';

@QueryHandler(GetOrdersQuery)
export class GetOrdersHandler implements IQueryHandler<GetOrdersQuery> {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly orderRepository: Repository<OrderEntity>,
  ) {}

  async execute() {
    const orders = await this.orderRepository.find({
      relations: {
        user: true,

        branch: true,

        items: {
          product: true,

          articul: {
            carModel: {
              carMake: true,
            },
          },
        },
      },

      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: 'Orders fetched successfully',

      orders,
    };
  }
}
