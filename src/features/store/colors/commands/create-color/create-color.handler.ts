import { BadRequestException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ColorEntity } from '../../entities/color.entity';
import { CreateColorCommand } from './create-color.command';

@CommandHandler(CreateColorCommand)
export class CreateColorHandler implements ICommandHandler<CreateColorCommand> {
  constructor(
    @InjectRepository(ColorEntity)
    private readonly colorRepository: Repository<ColorEntity>,
  ) {}

  async execute(command: CreateColorCommand) {
    const { dto } = command;

    const existingColor = await this.colorRepository.findOne({
      where: [
        {
          title: dto.title,
        },
        {
          color: dto.color,
        },
      ],
    });

    if (existingColor) {
      throw new BadRequestException('Color already exists');
    }

    const color = this.colorRepository.create({
      title: dto.title,
      color: dto.color,
    });

    const savedColor = await this.colorRepository.save(color);

    return {
      message: 'Color created successfully',

      color: savedColor,
    };
  }
}
