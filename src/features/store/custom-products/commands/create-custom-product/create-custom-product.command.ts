import { CreateCustomProductDto } from '../../dto/create-custom-product.dto';

export class CreateCustomProductCommand {
  constructor(
    public readonly dto: CreateCustomProductDto,

    public readonly file: Express.Multer.File,
  ) {}
}
