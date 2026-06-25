import { Column, Entity } from 'typeorm';
import { BaseModel } from '@/core/base-model/base-model';

@Entity('static_info')
export class StaticInfoEntity extends BaseModel {
  @Column({
    length: 128,
  })
  address: string;

  @Column({
    length: 16,
  })
  phoneNumber: string;

  @Column({
    length: 128,
  })
  workingHours: string;

  @Column({
    length: 64,
  })
  email: string;
}
