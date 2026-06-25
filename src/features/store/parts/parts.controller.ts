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
import { CreatePartDto } from './dto/create-part.dto';
import { CreatePartCommand } from './commands/create-part/create-part.command';
import { GetPartsQuery } from './queries/get-parts/get-parts.query';
import { Roles } from '@/features/authentication/auth/decorators/roles.decorator';
import { JwtAuthGuard } from '@/features/authentication/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/features/authentication/auth/guards/roles.guard';
import { UserRole } from '@/core/enums/user-role.enum';
import { multerOptions } from '@/config/multer.config';

@ApiTags('Parts')
@Controller('parts')
export class PartsController {
  constructor(
    private readonly commandBus: CommandBus,

    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({
    summary: 'Create part',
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

        parts: {
          type: 'string',
        },

        title: {
          type: 'string',
        },

        materialId: {
          type: 'number',
        },

        colorId: {
          type: 'number',
        },

        image: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @UseInterceptors(FileInterceptor('image', multerOptions('parts')))
  create(
    @Body()
    dto: CreatePartDto,

    @UploadedFile()
    file: Express.Multer.File,
  ) {
    return this.commandBus.execute(new CreatePartCommand(dto, file));
  }

  @Get()
  @ApiOperation({
    summary: 'Get parts',
  })
  getAll() {
    return this.queryBus.execute(new GetPartsQuery());
  }
}
