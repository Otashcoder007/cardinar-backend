import { Column, Entity } from 'typeorm';
import { BaseModel } from '@/core/base-model/base-model';
import { CategoryEnum } from '@/core/enums/category.enum';

@Entity('custom_models')
export class CustomModelEntity extends BaseModel {
  @Column({
    type: 'enum',
    enum: CategoryEnum,
  })
  category: CategoryEnum;

  @Column({
    unique: true,
    length: 128,
  })
  title: string;

  @Column()
  image: string;
}
