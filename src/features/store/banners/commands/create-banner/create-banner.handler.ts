import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BannerEntity } from '../../entities/banner.entity';
import { CreateBannerCommand } from './create-banner.command';

@CommandHandler(CreateBannerCommand)
export class CreateBannerHandler implements ICommandHandler<CreateBannerCommand> {
  constructor(
    @InjectRepository(BannerEntity)
    private readonly bannerRepository: Repository<BannerEntity>,
  ) {}

  async execute(command: CreateBannerCommand) {
    const { dto, file } = command;

    const existingBanner = await this.bannerRepository.findOne({
      where: {
        title: dto.title,
      },
    });

    if (existingBanner) {
      throw new BadRequestException('Banner already exists');
    }

    const banner = this.bannerRepository.create({
      title: dto.title,
      image: file.filename,
      isActive: dto.isActive ?? true,
    });

    const savedBanner = await this.bannerRepository.save(banner);

    return {
      message: 'Banner created successfully',
      banner: savedBanner,
    };
  }
}
