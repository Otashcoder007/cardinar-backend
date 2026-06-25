import { Column, Entity } from 'typeorm';
import { BaseModel } from '@/core/base-model/base-model';

@Entity('materials')
export class MaterialEntity extends BaseModel {
  @Column({
    unique: true,
    length: 64,
  })
  title: string;

  @Column({
    nullable: true,
    length: 512,
  })
  description?: string;
}
