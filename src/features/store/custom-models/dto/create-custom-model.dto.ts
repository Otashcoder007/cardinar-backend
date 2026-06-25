import { IsEnum, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { CategoryEnum } from '@/core/enums/category.enum';

export class CreateCustomModelDto {
  @ApiProperty({
    enum: CategoryEnum,
  })
  @IsEnum(CategoryEnum)
  category: CategoryEnum;

  @ApiProperty({
    example: 'Diamond Style',
  })
  @IsString()
  title: string;
}
