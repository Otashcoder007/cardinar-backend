import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PhoneNumberEntity } from '../../entities/phone-number.entity';
import { GetPhoneNumbersQuery } from './get-phone-numbers.query';

@QueryHandler(GetPhoneNumbersQuery)
export class GetPhoneNumbersHandler implements IQueryHandler<GetPhoneNumbersQuery> {
  constructor(
    @InjectRepository(PhoneNumberEntity)
    private readonly phoneNumberRepository: Repository<PhoneNumberEntity>,
  ) {}

  async execute() {
    const phoneNumbers = await this.phoneNumberRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: 'Phone numbers fetched successfully',

      phoneNumbers,
    };
  }
}
