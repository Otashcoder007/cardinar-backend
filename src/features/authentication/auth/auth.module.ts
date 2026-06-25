import 'dotenv/config';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { CqrsModule } from '@nestjs/cqrs';
import { User } from '@/features/authentication/auth/entities/user.entity';
import { AuthController } from './auth.controller';
import { RegisterHandler } from './commands/register/register.handler';
import { LoginHandler } from './commands/login/login.handler';
import { JwtStrategy } from './strategies/jwt.strategy';
import { RolesGuard } from '@/features/authentication/auth/guards/roles.guard';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),

    JwtModule.register({
      secret: process.env.JWT_SECRET,

      signOptions: {
        expiresIn: '7d',
      },
    }),

    CqrsModule,
  ],

  controllers: [AuthController],

  providers: [RegisterHandler, LoginHandler, JwtStrategy, RolesGuard],
})
export class AuthModule {}
