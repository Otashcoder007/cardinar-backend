import { BadRequestException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MaterialEntity } from '../../entities/material.entity';
import { CreateMaterialCommand } from './create-material.command';

@CommandHandler(CreateMaterialCommand)
export class CreateMaterialHandler implements ICommandHandler<CreateMaterialCommand> {
  constructor(
    @InjectRepository(MaterialEntity)
    private readonly materialRepository: Repository<MaterialEntity>,
  ) {}

  async execute(command: CreateMaterialCommand) {
    const { dto } = command;

    const existingMaterial = await this.materialRepository.findOne({
      where: {
        title: dto.title,
      },
    });

    if (existingMaterial) {
      throw new BadRequestException('Material already exists');
    }

    const material = this.materialRepository.create({
      title: dto.title,
      description: dto.description,
    });

    const savedMaterial = await this.materialRepository.save(material);

    return {
      message: 'Material created successfully',
      material: savedMaterial,
    };
  }
}
