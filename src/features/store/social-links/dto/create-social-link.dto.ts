import { IsString, IsUrl } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSocialLinkDto {
  @ApiProperty({
    example: 'Telegram',
  })
  @IsString()
  title: string;

  @ApiProperty({
    example: 'https://t.me/company',
  })
  @IsUrl()
  link: string;

  @ApiProperty({
    example: 'telegram.svg',
  })
  @IsString()
  icon: string;
}
