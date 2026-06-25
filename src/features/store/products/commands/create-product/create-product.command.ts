import { CreateProductDto } from '../../dto/create-product.dto';

export class CreateProductCommand {
  constructor(
    public readonly dto: CreateProductDto,

    public readonly files: Express.Multer.File[],
  ) {}
}
