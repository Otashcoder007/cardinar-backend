import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PartEntity } from '../../entities/part.entity';
import { CreatePartCommand } from './create-part.command';

@CommandHandler(CreatePartCommand)
export class CreatePartHandler implements ICommandHandler<CreatePartCommand> {
  constructor(
    @InjectRepository(PartEntity)
    private readonly partRepository: Repository<PartEntity>,
  ) {}

  async execute(command: CreatePartCommand) {
    const { dto, file } = command;

    const part = this.partRepository.create({
      category: dto.category,

      parts: dto.parts,

      title: dto.title,

      material: {
        id: dto.materialId,
      },

      color: {
        id: dto.colorId,
      },

      image: file.filename,
    });

    const savedPart = await this.partRepository.save(part);

    const finalPart = await this.partRepository.findOne({
      where: {
        id: savedPart.id,
      },

      relations: {
        material: true,
        color: true,
      },
    });

    return {
      message: 'Part created successfully',

      part: finalPart,
    };
  }
}
