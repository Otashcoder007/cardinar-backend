import { PaginationDto } from '../../dto/pagination.dto';

export class GetProductsQuery {
  constructor(public readonly query: PaginationDto) {}
}
