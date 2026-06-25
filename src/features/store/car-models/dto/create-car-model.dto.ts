import { IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateCarModelDto {
  @ApiProperty({
    example: 'M5',
  })
  @IsString()
  title: string;

  @ApiProperty({
    example: 1,
  })
  @Type(() => Number)
  @IsNumber()
  carMakeId: number;
}
