import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { PhoneNumberEntity } from './entities/phone-number.entity';
import { PhoneNumbersController } from './phone-numbers.controller';
import { CreatePhoneNumberHandler } from './commands/create-phone-number/create-phone-number.handler';
import { GetPhoneNumbersHandler } from './queries/get-phone-numbers/get-phone-numbers.handler';

@Module({
  imports: [TypeOrmModule.forFeature([PhoneNumberEntity]), CqrsModule],
  controllers: [PhoneNumbersController],
  providers: [CreatePhoneNumberHandler, GetPhoneNumbersHandler],
})
export class PhoneNumbersModule {}
