import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BranchEntity } from '../../entities/branch.entity';
import { CreateBranchCommand } from './create-branch.command';

@CommandHandler(CreateBranchCommand)
export class CreateBranchHandler implements ICommandHandler<CreateBranchCommand> {
  constructor(
    @InjectRepository(BranchEntity)
    private readonly branchRepository: Repository<BranchEntity>,
  ) {}

  async execute(command: CreateBranchCommand) {
    const { dto } = command;

    const existingBranch = await this.branchRepository.findOne({
      where: {
        title: dto.title,
      },
    });

    if (existingBranch) {
      throw new BadRequestException('Branch already exists');
    }

    const branch = this.branchRepository.create({
      ...dto,
    });

    const savedBranch = await this.branchRepository.save(branch);

    return {
      message: 'Branch created successfully',
      branch: savedBranch,
    };
  }
}
