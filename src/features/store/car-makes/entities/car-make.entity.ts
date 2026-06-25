import type { Relation } from 'typeorm';
import { Column, Entity, OneToMany } from 'typeorm';
import { CarModelEntity } from '@/features/store/car-models/entities/car-model.entity';
import { BaseModel } from '@/core/base-model/base-model';

@Entity('car_makes')
export class CarMakeEntity extends BaseModel {
  @Column({
    unique: true,
    length: 64,
  })
  title: string;

  @OneToMany(() => CarModelEntity, (model) => model.carMake)
  models: Relation<CarModelEntity[]>;
}
