import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateRequestDto } from './dto/create-request.dto';
import { CreateRequestCommand } from './commands/create-request/create-request.command';
import { GetRequestsQuery } from './queries/get-requests/get-requests.query';
import { JwtAuthGuard } from '@/features/authentication/auth/guards/jwt-auth.guard';

@ApiTags('Requests')
@Controller('requests')
export class RequestsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create request',
  })
  create(
    @Body()
    dto: CreateRequestDto,

    @Req()
    req: any,
  ) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    return this.commandBus.execute(new CreateRequestCommand(dto, req.user?.id));
  }

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Get requests',
  })
  getAll() {
    return this.queryBus.execute(new GetRequestsQuery());
  }
}
