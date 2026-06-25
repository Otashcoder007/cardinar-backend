import { BadRequestException } from '@nestjs/common';

import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { CustomModelEntity } from '../../entities/custom-model.entity';

import { CreateCustomModelCommand } from './create-custom-model.command';

@CommandHandler(CreateCustomModelCommand)
export class CreateCustomModelHandler implements ICommandHandler<CreateCustomModelCommand> {
  constructor(
    @InjectRepository(CustomModelEntity)
    private readonly customModelRepository: Repository<CustomModelEntity>,
  ) {}

  async execute(command: CreateCustomModelCommand) {
    const { dto, file } = command;

    const existingModel = await this.customModelRepository.findOne({
      where: {
        title: dto.title,
      },
    });

    if (existingModel) {
      throw new BadRequestException('Custom model already exists');
    }

    const customModel = this.customModelRepository.create({
      category: dto.category,
      title: dto.title,
      image: file.filename,
    });

    const savedCustomModel = await this.customModelRepository.save(customModel);

    return {
      message: 'Custom model created successfully',

      customModel: savedCustomModel,
    };
  }
}
