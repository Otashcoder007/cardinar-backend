import { CreateProductColorDto } from '@/features/store/product-colors/dto/create-product-color.dto';

export class CreateProductColorCommand {
  constructor(public readonly dto: CreateProductColorDto) {}
}
