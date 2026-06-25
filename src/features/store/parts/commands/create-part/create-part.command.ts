import { CreatePartDto } from '../../dto/create-part.dto';

export class CreatePartCommand {
  constructor(
    public readonly dto: CreatePartDto,

    public readonly file: Express.Multer.File,
  ) {}
}
