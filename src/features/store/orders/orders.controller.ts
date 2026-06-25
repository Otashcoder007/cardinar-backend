import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateOrderDto } from './dto/create-order.dto';
import { CreateOrderCommand } from './commands/create-order/create-order.command';
import { GetOrdersQuery } from './queries/get-orders/get-orders.query';
import { GetOrderQuery } from './queries/get-order/get-order.query';
import { JwtAuthGuard } from '@/features/authentication/auth/guards/jwt-auth.guard';
import { UpdateOrderStatusDto } from '@/features/store/orders/dto/update-order-status.dto';
import { UpdateOrderStatusCommand } from '@/features/store/orders/commands/update-order-status/update-order-status.command';

@ApiTags('Orders')
@Controller('orders')
export class OrdersController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create order',
  })
  create(
    @Body()
    dto: CreateOrderDto,

    @Req()
    req: any,
  ) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access,@typescript-eslint/no-unsafe-argument
    return this.commandBus.execute(new CreateOrderCommand(dto, req.user?.id));
  }

  @Patch(':id/status')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Update order status',
  })
  updateStatus(
    @Param('id')
    id: string,

    @Body()
    dto: UpdateOrderStatusDto,
  ) {
    return this.commandBus.execute(new UpdateOrderStatusCommand(+id, dto.status));
  }

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Get orders',
  })
  getAll() {
    return this.queryBus.execute(new GetOrdersQuery());
  }

  @Get(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Get order',
  })
  getOne(
    @Param('id')
    id: number,
  ) {
    return this.queryBus.execute(new GetOrderQuery(+id));
  }
}
