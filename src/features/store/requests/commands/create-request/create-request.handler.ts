import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RequestEntity } from '../../entities/request.entity';
import { CreateRequestCommand } from './create-request.command';

@CommandHandler(CreateRequestCommand)
export class CreateRequestHandler implements ICommandHandler<CreateRequestCommand> {
  constructor(
    @InjectRepository(RequestEntity)
    private readonly requestRepository: Repository<RequestEntity>,
  ) {}

  async execute(command: CreateRequestCommand) {
    const { dto, userId } = command;

    const request = this.requestRepository.create({
      user: userId ? { id: userId } : undefined,

      fullName: dto.fullName,

      phoneNumber: dto.phoneNumber,

      email: dto.email,

      comments: dto.comments,
    });

    const savedRequest = await this.requestRepository.save(request);

    return {
      message: 'Request created successfully',

      request: savedRequest,
    };
  }
}
