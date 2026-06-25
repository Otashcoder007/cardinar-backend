import { UpsertStaticInfoDto } from '../../dto/upsert-static-info.dto';

export class UpsertStaticInfoCommand {
  constructor(public readonly dto: UpsertStaticInfoDto) {}
}
