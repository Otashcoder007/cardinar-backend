import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseModel } from '@/core/base-model/base-model';
import { CarMakeEntity } from '@/features/store/car-makes/entities/car-make.entity';
import { CarModelEntity } from '@/features/store/car-models/entities/car-model.entity';
import { CategoryEnum } from '@/core/enums/category.enum';
import { CustomModelEntity } from '@/features/store/custom-models/entities/custom-model.entity';

@Entity('custom_products')
export class CustomProductEntity extends BaseModel {
  @Column({
    length: 64,
  })
  fullName: string;

  @Column({
    length: 16,
  })
  phoneNumber: string;

  @Column({
    nullable: true,
    length: 64,
  })
  email?: string;

  @ManyToOne(() => CarMakeEntity, {
    nullable: false,
  })
  carMake: CarMakeEntity;

  @ManyToOne(() => CarModelEntity, {
    nullable: false,
  })
  carModel: CarModelEntity;

  @Column({
    type: 'enum',
    enum: CategoryEnum,
  })
  category: CategoryEnum;

  @ManyToOne(() => CustomModelEntity, {
    nullable: false,
  })
  model: CustomModelEntity;

  @Column({
    default: false,
  })
  withLogo: boolean;

  @Column()
  image: string;

  @Column({
    default: true,
  })
  isActive: boolean;
}
