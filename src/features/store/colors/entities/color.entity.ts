import { Column, Entity, OneToMany } from 'typeorm';
import { BaseModel } from '@/core/base-model/base-model';
import { ProductColorEntity } from '@/features/store/product-colors/entities/product-color.entity';

@Entity('colors')
export class ColorEntity extends BaseModel {
  @Column({
    unique: true,
    length: 64,
  })
  title: string;

  @Column({
    unique: true,
    length: 12,
  })
  color: string;

  @OneToMany(() => ProductColorEntity, (productColor) => productColor.color)
  productColors: ProductColorEntity[];
}
