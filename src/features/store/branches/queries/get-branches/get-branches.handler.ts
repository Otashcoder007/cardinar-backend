import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BranchEntity } from '../../entities/branch.entity';
import { GetBranchesQuery } from './get-branches.query';

@QueryHandler(GetBranchesQuery)
export class GetBranchesHandler implements IQueryHandler<GetBranchesQuery> {
  constructor(
    @InjectRepository(BranchEntity)
    private readonly branchRepository: Repository<BranchEntity>,
  ) {}

  async execute() {
    const branches = await this.branchRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: 'Branches fetched successfully',

      branches,
    };
  }
}
