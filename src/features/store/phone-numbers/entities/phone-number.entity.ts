import { Column, Entity } from 'typeorm';
import { BaseModel } from '@/core/base-model/base-model';

@Entity('phone_numbers')
export class PhoneNumberEntity extends BaseModel {
  @Column({
    unique: true,
    length: 16,
  })
  phoneNumber: string;
}
