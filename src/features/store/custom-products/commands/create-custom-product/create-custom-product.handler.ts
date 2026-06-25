import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CustomProductEntity } from '../../entities/custom-product.entity';
import { CreateCustomProductCommand } from './create-custom-product.command';

@CommandHandler(CreateCustomProductCommand)
export class CreateCustomProductHandler implements ICommandHandler<CreateCustomProductCommand> {
  constructor(
    @InjectRepository(CustomProductEntity)
    private readonly customProductRepository: Repository<CustomProductEntity>,
  ) {}

  async execute(command: CreateCustomProductCommand) {
    const { dto, file } = command;

    const customProduct = this.customProductRepository.create({
      fullName: dto.fullName,

      phoneNumber: dto.phoneNumber,

      email: dto.email,

      carMake: {
        id: dto.carMakeId,
      },

      carModel: {
        id: dto.carModelId,
      },

      category: dto.category,

      model: {
        id: dto.modelId,
      },

      withLogo: dto.withLogo,

      image: file.filename,
    });

    const savedCustomProduct = await this.customProductRepository.save(customProduct);

    const finalCustomProduct = await this.customProductRepository.findOne({
      where: {
        id: savedCustomProduct.id,
      },

      relations: {
        carMake: true,
        carModel: true,
        model: true,
      },
    });

    return {
      message: 'Custom product created successfully',

      customProduct: finalCustomProduct,
    };
  }
}
