import { CreateCarModelDto } from '../../dto/create-car-model.dto';

export class CreateCarModelCommand {
  constructor(public readonly dto: CreateCarModelDto) {}
}
