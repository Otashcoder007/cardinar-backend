import { CreateSocialLinkDto } from '../../dto/create-social-link.dto';

export class CreateSocialLinkCommand {
  constructor(public readonly dto: CreateSocialLinkDto) {}
}
