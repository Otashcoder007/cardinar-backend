import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { RegisterCommand } from './register.command';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '@/features/authentication/auth/entities/user.entity';
import { Repository } from 'typeorm';
import { BadRequestException } from '@nestjs/common';
import * as argon2 from 'argon2';

@CommandHandler(RegisterCommand)
export class RegisterHandler implements ICommandHandler<RegisterCommand> {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async execute(command: RegisterCommand) {
    const { dto } = command;

    const existingUser = await this.userRepository.findOne({
      where: [
        {
          email: dto.email,
        },
        {
          phoneNumber: dto.phoneNumber,
        },
      ],
    });

    if (existingUser) {
      throw new BadRequestException('User already exists');
    }

    const hashedPassword = await argon2.hash(dto.password);

    const user = this.userRepository.create({
      ...dto,
      password: hashedPassword,
    });

    const savedUser = await this.userRepository.save(user);

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    delete savedUser.password;

    return {
      message: 'User registered successfully',
      user: savedUser,
    };
  }
}
