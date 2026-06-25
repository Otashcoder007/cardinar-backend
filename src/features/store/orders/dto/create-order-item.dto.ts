import { IsNumber } from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

import { Type } from 'class-transformer';

export class CreateOrderItemDto {
  @ApiProperty({
    example: 1,
  })
  @Type(() => Number)
  @IsNumber()
  productId: number;

  @ApiProperty({
    example: 1,
  })
  @Type(() => Number)
  @IsNumber()
  articulId: number;

  @ApiProperty({
    example: 2,
  })
  @Type(() => Number)
  @IsNumber()
  quantity: number;
}
