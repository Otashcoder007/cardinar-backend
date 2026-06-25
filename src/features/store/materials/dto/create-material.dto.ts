import { IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMaterialDto {
  @ApiProperty({
    example: 'Premium Leather',
  })
  @IsString()
  title: string;

  @ApiProperty({
    example: 'High quality premium leather material',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;
}
