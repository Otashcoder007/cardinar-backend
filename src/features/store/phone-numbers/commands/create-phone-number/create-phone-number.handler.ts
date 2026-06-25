import { BadRequestException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PhoneNumberEntity } from '../../entities/phone-number.entity';
import { CreatePhoneNumberCommand } from './create-phone-number.command';

@CommandHandler(CreatePhoneNumberCommand)
export class CreatePhoneNumberHandler implements ICommandHandler<CreatePhoneNumberCommand> {
  constructor(
    @InjectRepository(PhoneNumberEntity)
    private readonly phoneNumberRepository: Repository<PhoneNumberEntity>,
  ) {}

  async execute(command: CreatePhoneNumberCommand) {
    const { dto } = command;

    const existing = await this.phoneNumberRepository.findOne({
      where: {
        phoneNumber: dto.phoneNumber,
      },
    });

    if (existing) {
      throw new BadRequestException('Phone number already exists');
    }

    const phoneNumber = this.phoneNumberRepository.create({
      phoneNumber: dto.phoneNumber,
    });

    const saved = await this.phoneNumberRepository.save(phoneNumber);

    return {
      message: 'Phone number created successfully',

      phoneNumber: saved,
    };
  }
}
