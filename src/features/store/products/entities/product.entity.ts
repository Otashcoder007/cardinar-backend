import { BaseModel } from '@/core/base-model/base-model';
import type { Relation } from 'typeorm';
import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { ImageEntity } from '@/features/store/products/entities/image.entity';
import { CategoryEntity } from '@/features/store/categories/entities/category.entity';
import { ProductColorEntity } from '@/features/store/product-colors/entities/product-color.entity';
import { ArticulEntity } from '@/features/store/articul/entities/articul.entity';

@Entity('products')
export class ProductEntity extends BaseModel {
  @Column({ length: 128 })
  title: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  price: number;
  @Column({
    type: 'text',
    nullable: true,
  })
  description?: string;

  @Column({
    default: false,
  })
  isPremium: boolean;

  @OneToMany(() => ImageEntity, (image) => image.product, {
    cascade: true,
  })
  images: Relation<ImageEntity[]>;

  @ManyToOne(() => CategoryEntity, (category) => category.products, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  category: Relation<CategoryEntity>;

  @OneToMany(() => ProductColorEntity, (productColor) => productColor.product)
  productColors: ProductColorEntity[];

  @OneToMany(() => ArticulEntity, (articul) => articul.product)
  articuls: ArticulEntity[];
}
