import { CreateMaterialDto } from '../../dto/create-material.dto';

export class CreateMaterialCommand {
  constructor(public readonly dto: CreateMaterialDto) {}
}
