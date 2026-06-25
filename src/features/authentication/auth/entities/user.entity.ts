import { Column, Entity } from 'typeorm';
import { BaseModel } from '@/core/base-model/base-model';
import { UserRole } from '@/core/enums/user-role.enum';

@Entity(`users`)
export class User extends BaseModel {
  @Column({ length: 64 })
  fullName: string;

  @Column({ unique: true, length: 16 })
  phoneNumber: string;

  @Column({ unique: true, length: 64 })
  email: string;

  @Column()
  password: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  role: UserRole;
}
