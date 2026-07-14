import { IsBoolean, IsNumber, IsOptional, IsString, IsArray } from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

import { Type } from 'class-transformer';

export class CreateProductDto {
  @ApiProperty()
  @IsString()
  title: string;

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  price: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty()
  @Type(() => Boolean)
  @IsBoolean()
  isPremium: boolean;

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  categoryId: number;

  @ApiProperty({
    type: [Number],
  })
  @IsArray()
  @Type(() => Number)
  colorIds: number[];
}
