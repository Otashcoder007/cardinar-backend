import type { Relation } from 'typeorm';
import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { CarMakeEntity } from '@/features/store/car-makes/entities/car-make.entity';
import { BaseModel } from '@/core/base-model/base-model';
import { ArticulEntity } from '@/features/store/articul/entities/articul.entity';

@Entity('car_models')
export class CarModelEntity extends BaseModel {
  @Column({
    unique: true,
    length: 64,
  })
  title: string;

  @ManyToOne(() => CarMakeEntity, (carMake) => carMake.models, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  carMake: Relation<CarMakeEntity>;

  @OneToMany(() => ArticulEntity, (articul) => articul.carModel)
  articuls: Relation<ArticulEntity[]>;
}
