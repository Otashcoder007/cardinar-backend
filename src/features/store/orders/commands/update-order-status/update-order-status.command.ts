import { OrderStatusEnum } from '@/core/enums/order-status.enum';

export class UpdateOrderStatusCommand {
  constructor(
    public readonly orderId: number,
    public readonly status: OrderStatusEnum,
  ) {}
}
