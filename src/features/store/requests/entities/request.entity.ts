import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseModel } from '@/core/base-model/base-model';
import { User } from '@/features/authentication/auth/entities/user.entity';

@Entity('requests')
export class RequestEntity extends BaseModel {
  @ManyToOne(() => User, {
    nullable: true,
  })
  user?: User;

  @Column({
    length: 64,
  })
  fullName: string;

  @Column({
    length: 16,
  })
  phoneNumber: string;

  @Column({
    nullable: true,
    length: 64,
  })
  email?: string;

  @Column({
    nullable: true,
    length: 2000,
  })
  comments?: string;
}
