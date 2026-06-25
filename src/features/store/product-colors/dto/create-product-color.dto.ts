import { IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateProductColorDto {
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
  colorId: number;
}
