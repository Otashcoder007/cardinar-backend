import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { CategoryEnum } from '@/core/enums/category.enum';

export class CreateCustomProductDto {
  @ApiProperty()
  @IsString()
  fullName: string;

  @ApiProperty()
  @IsString()
  phoneNumber: string;

  @ApiProperty({
    required: false,
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  carMakeId: number;

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  carModelId: number;

  @ApiProperty({
    enum: CategoryEnum,
  })
  @IsEnum(CategoryEnum)
  category: CategoryEnum;

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  modelId: number;

  @ApiProperty()
  @Type(() => Boolean)
  @IsBoolean()
  withLogo: boolean;
}
