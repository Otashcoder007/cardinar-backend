import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePhoneNumberDto {
  @ApiProperty({
    example: '+998901112233',
  })
  @IsString()
  phoneNumber: string;
}
