import { CreateCustomModelDto } from '../../dto/create-custom-model.dto';

export class CreateCustomModelCommand {
  constructor(
    public readonly dto: CreateCustomModelDto,
    public readonly file: Express.Multer.File,
  ) {}
}
