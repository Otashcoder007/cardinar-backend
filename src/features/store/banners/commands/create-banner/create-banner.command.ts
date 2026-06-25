import { CreateBannerDto } from '../../dto/create-banner.dto';

export class CreateBannerCommand {
  constructor(
    public readonly dto: CreateBannerDto,

    public readonly file: Express.Multer.File,
  ) {}
}
