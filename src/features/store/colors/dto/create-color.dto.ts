import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateColorDto {
  @ApiProperty({
    example: 'Black',
  })
  @IsString()
  title: string;

  @ApiProperty({
    example: '#000000',
  })
  @IsString()
  color: string;
}
