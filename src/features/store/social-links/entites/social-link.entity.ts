import { Column, Entity } from 'typeorm';
import { BaseModel } from '@/core/base-model/base-model';

@Entity('social_links')
export class SocialLinkEntity extends BaseModel {
  @Column({
    length: 64,
  })
  title: string;

  @Column({
    unique: true,
    length: 256,
  })
  link: string;

  @Column({
    length: 128,
  })
  icon: string;
}
