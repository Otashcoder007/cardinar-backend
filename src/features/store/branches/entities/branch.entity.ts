import { Column, Entity } from 'typeorm';
import { BaseModel } from '@/core/base-model/base-model';
import { BranchTypeEnum } from '@/core/enums/branch-type.enum';

@Entity('branches')
export class BranchEntity extends BaseModel {
  @Column({
    length: 128,
  })
  title: string;

  @Column({
    length: 128,
  })
  address: string;

  @Column({
    nullable: true,
    length: 64,
  })
  district?: string;

  @Column({
    length: 64,
  })
  region: string;

  @Column({
    length: 16,
  })
  phoneNumber: string;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 9,
  })
  longitude: number;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 9,
  })
  latitude: number;

  @Column({
    default: true,
  })
  isActive: boolean;

  @Column({
    type: 'enum',
    enum: BranchTypeEnum,
  })
  branchType: BranchTypeEnum;
}
