import { BadRequestException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductColorEntity } from '../../entities/product-color.entity';
import { CreateProductColorCommand } from './create-product-color.command';

@CommandHandler(CreateProductColorCommand)
export class CreateProductColorHandler implements ICommandHandler<CreateProductColorCommand> {
  constructor(
    @InjectRepository(ProductColorEntity)
    private readonly productColorRepository: Repository<ProductColorEntity>,
  ) {}

  async execute(command: CreateProductColorCommand) {
    const { dto } = command;

    const existingProductColor = await this.productColorRepository.findOne({
      where: {
        product: {
          id: dto.productId,
        },

        color: {
          id: dto.colorId,
        },
      },

      relations: {
        product: true,
        color: true,
      },
    });

    if (existingProductColor) {
      throw new BadRequestException('Product color already exists');
    }

    const productColor = this.productColorRepository.create({
      product: {
        id: dto.productId,
      },

      color: {
        id: dto.colorId,
      },
    });

    const savedProductColor = await this.productColorRepository.save(productColor);

    const finalProductColor = await this.productColorRepository.findOne({
      where: {
        id: savedProductColor.id,
      },

      relations: {
        product: {
          images: true,
          category: true,
        },

        color: true,
      },
    });

    return {
      message: 'Product color created successfully',

      productColor: finalProductColor,
    };
  }
}
