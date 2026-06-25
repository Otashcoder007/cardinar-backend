import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCarMakeDto {
  @ApiProperty()
  @IsString()
  title: string;
}
