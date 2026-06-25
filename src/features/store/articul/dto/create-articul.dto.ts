import { IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateArticulDto {
  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  productId: number;

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  carModelId: number;
}
