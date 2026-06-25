import { BadRequestException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateSocialLinkCommand } from './create-social-link.command';
import { SocialLinkEntity } from '@/features/store/social-links/entites/social-link.entity';

@CommandHandler(CreateSocialLinkCommand)
export class CreateSocialLinkHandler implements ICommandHandler<CreateSocialLinkCommand> {
  constructor(
    @InjectRepository(SocialLinkEntity)
    private readonly socialLinkRepository: Repository<SocialLinkEntity>,
  ) {}

  async execute(command: CreateSocialLinkCommand) {
    const { dto } = command;

    const existing = await this.socialLinkRepository.findOne({
      where: {
        link: dto.link,
      },
    });

    if (existing) {
      throw new BadRequestException('Social link already exists');
    }

    const socialLink = this.socialLinkRepository.create({
      ...dto,
    });

    const saved = await this.socialLinkRepository.save(socialLink);

    return {
      message: 'Social link created successfully',

      socialLink: saved,
    };
  }
}
