import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreatePhoneNumberDto } from './dto/create-phone-number.dto';
import { CreatePhoneNumberCommand } from './commands/create-phone-number/create-phone-number.command';
import { GetPhoneNumbersQuery } from './queries/get-phone-numbers/get-phone-numbers.query';
import { Roles } from '@/features/authentication/auth/decorators/roles.decorator';
import { JwtAuthGuard } from '@/features/authentication/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/features/authentication/auth/guards/roles.guard';
import { UserRole } from '@/core/enums/user-role.enum';

@ApiTags('Phone Numbers')
@Controller('phone-numbers')
export class PhoneNumbersController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiOperation({
    summary: 'Create phone number',
  })
  create(
    @Body()
    dto: CreatePhoneNumberDto,
  ) {
    return this.commandBus.execute(new CreatePhoneNumberCommand(dto));
  }

  @Get()
  @ApiOperation({
    summary: 'Get phone numbers',
  })
  getAll() {
    return this.queryBus.execute(new GetPhoneNumbersQuery());
  }
}
