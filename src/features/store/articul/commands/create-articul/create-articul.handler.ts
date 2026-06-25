import { BadRequestException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ArticulEntity } from '../../entities/articul.entity';
import { CreateArticulCommand } from './create-articul.command';

@CommandHandler(CreateArticulCommand)
export class CreateArticulHandler implements ICommandHandler<CreateArticulCommand> {
  constructor(
    @InjectRepository(ArticulEntity)
    private readonly articulRepository: Repository<ArticulEntity>,
  ) {}

  async execute(command: CreateArticulCommand) {
    const { dto } = command;

    const existingArticul = await this.articulRepository.findOne({
      where: {
        product: {
          id: dto.productId,
        },

        carModel: {
          id: dto.carModelId,
        },
      },

      relations: {
        product: true,
        carModel: true,
      },
    });

    if (existingArticul) {
      throw new BadRequestException('Articul already exists');
    }

    const articul = this.articulRepository.create({
      product: {
        id: dto.productId,
      },

      carModel: {
        id: dto.carModelId,
      },
    });

    const savedArticul = await this.articulRepository.save(articul);

    const finalArticul = await this.articulRepository.findOne({
      where: {
        id: savedArticul.id,
      },

      relations: {
        product: true,
        carModel: {
          carMake: true,
        },
      },
    });

    return {
      message: 'Articul created successfully',

      articul: finalArticul,
    };
  }
}
