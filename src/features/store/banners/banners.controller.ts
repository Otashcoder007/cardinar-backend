import {
  Body,
  Controller,
  Get,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateBannerDto } from './dto/create-banner.dto';
import { CreateBannerCommand } from './commands/create-banner/create-banner.command';
import { GetBannersQuery } from './queries/get-banners/get-banners.query';
import { JwtAuthGuard } from '@/features/authentication/auth/guards/jwt-auth.guard';
import { multerOptions } from '@/config/multer.config';
import { RolesGuard } from '@/features/authentication/auth/guards/roles.guard';
import { Roles } from '@/features/authentication/auth/decorators/roles.decorator';
import { UserRole } from '@/core/enums/user-role.enum';

@ApiTags('Banners')
@Controller('banners')
export class BannersController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiConsumes('multipart/form-data')
  @ApiOperation({
    summary: 'Create banner',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: {
          type: 'string',
        },
        isActive: {
          type: 'boolean',
        },
        image: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @UseInterceptors(FileInterceptor('image', multerOptions('banners')))
  create(
    @Body()
    dto: CreateBannerDto,

    @UploadedFile()
    file: Express.Multer.File,
  ) {
    return this.commandBus.execute(new CreateBannerCommand(dto, file));
  }

  @Get()
  @ApiOperation({
    summary: 'Get banners',
  })
  getAll() {
    return this.queryBus.execute(new GetBannersQuery());
  }
}
