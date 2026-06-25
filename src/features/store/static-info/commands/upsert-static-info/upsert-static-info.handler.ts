import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpsertStaticInfoCommand } from './upsert-static-info.command';
import { StaticInfoEntity } from '@/features/store/static-info/entites/static-info.entity';

@CommandHandler(UpsertStaticInfoCommand)
export class UpsertStaticInfoHandler implements ICommandHandler<UpsertStaticInfoCommand> {
  constructor(
    @InjectRepository(StaticInfoEntity)
    private readonly staticInfoRepository: Repository<StaticInfoEntity>,
  ) {}

  async execute(command: UpsertStaticInfoCommand) {
    const { dto } = command;

    let info = await this.staticInfoRepository.findOne({
      where: {},
    });

    if (!info) {
      info = this.staticInfoRepository.create({
        ...dto,
      });
    } else {
      Object.assign(info, dto);
    }

    const saved = await this.staticInfoRepository.save(info);

    return {
      message: 'Static info saved successfully',

      staticInfo: saved,
    };
  }
}
