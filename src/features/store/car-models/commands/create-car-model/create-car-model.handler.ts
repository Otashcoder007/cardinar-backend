import { BadRequestException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CarModelEntity } from '../../entities/car-model.entity';
import { CreateCarModelCommand } from './create-car-model.command';

@CommandHandler(CreateCarModelCommand)
export class CreateCarModelHandler implements ICommandHandler<CreateCarModelCommand> {
  constructor(
    @InjectRepository(CarModelEntity)
    private readonly carModelRepository: Repository<CarModelEntity>,
  ) {}

  async execute(command: CreateCarModelCommand) {
    const { dto } = command;

    const existingCarModel = await this.carModelRepository.findOne({
      where: {
        title: dto.title,
      },
    });

    if (existingCarModel) {
      throw new BadRequestException('Car model already exists');
    }

    const carModel = this.carModelRepository.create({
      title: dto.title,

      carMake: {
        id: dto.carMakeId,
      },
    });

    const savedCarModel = await this.carModelRepository.save(carModel);

    return {
      message: 'Car model created successfully',

      carModel: savedCarModel,
    };
  }
}
