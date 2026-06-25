import type { Relation } from 'typeorm';
import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseModel } from '@/core/base-model/base-model';
import { CategoryEnum } from '@/core/enums/category.enum';
import { PartsEnum } from '@/core/enums/parts.enum';
import { MaterialEntity } from '@/features/store/materials/entities/material.entity';
import { ColorEntity } from '@/features/store/colors/entities/color.entity';

@Entity('parts')
export class PartEntity extends BaseModel {
  @Column({
    type: 'enum',
    enum: CategoryEnum,
  })
  category: CategoryEnum;

  @Column({
    type: 'enum',
    enum: PartsEnum,
  })
  parts: PartsEnum;

  @Column({
    nullable: true,
    length: 128,
  })
  title?: string;

  @ManyToOne(() => MaterialEntity, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  material: Relation<MaterialEntity>;

  @ManyToOne(() => ColorEntity, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  color: Relation<ColorEntity>;

  @Column()
  image: string;
}
