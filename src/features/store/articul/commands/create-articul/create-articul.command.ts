import { CreateArticulDto } from '../../dto/create-articul.dto';

export class CreateArticulCommand {
  constructor(public readonly dto: CreateArticulDto) {}
}
