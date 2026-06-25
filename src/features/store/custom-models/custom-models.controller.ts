import {
  Body,
  Controller,
  Get,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';

import { FileInterceptor } from '@nestjs/platform-express';

import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { CreateCustomModelDto } from './dto/create-custom-model.dto';
import { CreateCustomModelCommand } from './commands/create-custom-model/create-custom-model.command';
import { GetCustomModelsQuery } from './queries/get-custom-models/get-custom-models.query';
import { Roles } from '@/features/authentication/auth/decorators/roles.decorator';
import { multerOptions } from '@/config/multer.config';
import { JwtAuthGuard } from '@/features/authentication/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/features/authentication/auth/guards/roles.guard';
import { UserRole } from '@/core/enums/user-role.enum';

@ApiTags('Custom Models')
@Controller('custom-models')
export class CustomModelsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({
    summary: 'Create custom model',
  })
  @ApiBearerAuth()
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
        },
        title: {
          type: 'string',
        },
        image: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @UseInterceptors(FileInterceptor('image', multerOptions('custom-models')))
  create(
    @Body()
    dto: CreateCustomModelDto,

    @UploadedFile()
    file: Express.Multer.File,
  ) {
    return this.commandBus.execute(new CreateCustomModelCommand(dto, file));
  }

  @Get()
  @ApiOperation({
    summary: 'Get custom models',
  })
  getAll() {
    return this.queryBus.execute(new GetCustomModelsQuery());
  }
}
