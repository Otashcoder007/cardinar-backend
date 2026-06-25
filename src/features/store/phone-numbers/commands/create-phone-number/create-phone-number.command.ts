import { CreatePhoneNumberDto } from '../../dto/create-phone-number.dto';

export class CreatePhoneNumberCommand {
  constructor(public readonly dto: CreatePhoneNumberDto) {}
}
