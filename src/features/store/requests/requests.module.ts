import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { RequestEntity } from './entities/request.entity';
import { RequestsController } from './requests.controller';
import { CreateRequestHandler } from './commands/create-request/create-request.handler';
import { GetRequestsHandler } from './queries/get-requests/get-requests.handler';
import { User } from '@/features/authentication/auth/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RequestEntity, User]), CqrsModule],

  controllers: [RequestsController],

  providers: [CreateRequestHandler, GetRequestsHandler],
})
export class RequestsModule {}
