import { BadRequestException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CarMakeEntity } from '../../entities/car-make.entity';
import { CreateCarMakeCommand } from './create-car-make.command';

@CommandHandler(CreateCarMakeCommand)
export class CreateCarMakeHandler implements ICommandHandler<CreateCarMakeCommand> {
  constructor(
    @InjectRepository(CarMakeEntity)
    private readonly carMakeRepository: Repository<CarMakeEntity>,
  ) {}

  async execute(command: CreateCarMakeCommand) {
    const { dto } = command;

    const existingCarMake = await this.carMakeRepository.findOne({
      where: {
        title: dto.title,
      },
    });

    if (existingCarMake) {
      throw new BadRequestException('Car make already exists');
    }

    const carMake = this.carMakeRepository.create({
      title: dto.title,
    });

    const savedCarMake = await this.carMakeRepository.save(carMake);

    return {
      message: 'Car make created successfully',

      carMake: savedCarMake,
    };
  }
}
