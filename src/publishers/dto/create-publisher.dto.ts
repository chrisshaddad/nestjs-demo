import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePublisherDto {
  @ApiProperty({
    description: 'The name of the publisher',
    example: 'Penguin Books',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'The country where the publisher is located',
    example: 'United Kingdom',
    required: false,
  })
  @IsString()
  @IsOptional()
  country?: string;
}
