import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { CategoryEnum } from '@/core/enums/category.enum';
import { PartsEnum } from '@/core/enums/parts.enum';

export class CreatePartDto {
  @ApiProperty({
    enum: CategoryEnum,
  })
  @IsEnum(CategoryEnum)
  category: CategoryEnum;

  @ApiProperty({
    enum: PartsEnum,
  })
  @IsEnum(PartsEnum)
  parts: PartsEnum;

  @ApiProperty({
    required: false,
  })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({
    example: 1,
  })
  @Type(() => Number)
  @IsNumber()
  materialId: number;

  @ApiProperty({
    example: 1,
  })
  @Type(() => Number)
  @IsNumber()
  colorId: number;
}
