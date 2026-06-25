import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RequestEntity } from '../../entities/request.entity';
import { GetRequestsQuery } from './get-requests.query';

@QueryHandler(GetRequestsQuery)
export class GetRequestsHandler implements IQueryHandler<GetRequestsQuery> {
  constructor(
    @InjectRepository(RequestEntity)
    private readonly requestRepository: Repository<RequestEntity>,
  ) {}

  async execute() {
    const requests = await this.requestRepository.find({
      relations: {
        user: true,
      },

      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: 'Requests fetched successfully',

      requests,
    };
  }
}
