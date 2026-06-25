import { CreateCarMakeDto } from '../../dto/create-car-make.dto';

export class CreateCarMakeCommand {
  constructor(public readonly dto: CreateCarMakeDto) {}
}
