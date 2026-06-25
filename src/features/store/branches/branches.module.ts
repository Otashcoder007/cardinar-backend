import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { BranchEntity } from './entities/branch.entity';
import { BranchesController } from './branches.controller';
import { CreateBranchHandler } from './commands/create-branch/create-branch.handler';
import { GetBranchesHandler } from './queries/get-branches/get-branches.handler';

@Module({
  imports: [TypeOrmModule.forFeature([BranchEntity]), CqrsModule],
  controllers: [BranchesController],
  providers: [CreateBranchHandler, GetBranchesHandler],
})
export class BranchesModule {}
