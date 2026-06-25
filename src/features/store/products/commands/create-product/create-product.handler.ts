import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { ProductEntity } from '../../entities/product.entity';

import { ImageEntity } from '../../entities/image.entity';

import { CreateProductCommand } from './create-product.command';

@CommandHandler(CreateProductCommand)
export class CreateProductHandler implements ICommandHandler<CreateProductCommand> {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,

    @InjectRepository(ImageEntity)
    private readonly imageRepository: Repository<ImageEntity>,
  ) {}

  async execute(command: CreateProductCommand) {
    const { dto, files } = command;

    const product = this.productRepository.create({
      title: dto.title,
      price: dto.price,
      description: dto.description,
      isPremium: dto.isPremium,
      category: {
        id: dto.categoryId,
      },
    });

    const savedProduct = await this.productRepository.save(product);

    if (files?.length) {
      const images = files.map((file, index) =>
        this.imageRepository.create({
          image: file.filename,

          position: index,

          product: savedProduct,
        }),
      );

      await this.imageRepository.save(images);
    }

    const finalProduct = await this.productRepository.findOne({
      where: {
        id: savedProduct.id,
      },

      relations: {
        images: true,
      },
    });

    return {
      message: 'Product created successfully',

      product: finalProduct,
    };
  }
}
