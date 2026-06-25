import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateBranchDto } from './dto/create-branch.dto';
import { CreateBranchCommand } from './commands/create-branch/create-branch.command';
import { GetBranchesQuery } from './queries/get-branches/get-branches.query';
import { Roles } from '@/features/authentication/auth/decorators/roles.decorator';
import { JwtAuthGuard } from '@/features/authentication/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/features/authentication/auth/guards/roles.guard';
import { UserRole } from '@/core/enums/user-role.enum';

@ApiTags('Branches')
@Controller('branches')
export class BranchesController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiOperation({
    summary: 'Create branch',
  })
  create(
    @Body()
    dto: CreateBranchDto,
  ) {
    return this.commandBus.execute(new CreateBranchCommand(dto));
  }

  @Get()
  @ApiOperation({
    summary: 'Get branches',
  })
  getAll() {
    return this.queryBus.execute(new GetBranchesQuery());
  }
}
