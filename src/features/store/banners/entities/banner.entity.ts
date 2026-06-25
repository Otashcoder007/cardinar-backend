import { Column, Entity } from 'typeorm';
import { BaseModel } from '@/core/base-model/base-model';

@Entity('banners')
export class BannerEntity extends BaseModel {
  @Column({
    length: 128,
  })
  title: string;

  @Column()
  image: string;

  @Column({
    default: true,
  })
  isActive: boolean;
}
