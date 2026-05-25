import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsArray,
  IsOptional,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookDto {
  @ApiProperty({
    description: 'The title of the book',
    example: 'Pride and Prejudice',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ description: 'The ID of the author', example: 1 })
  @IsNumber()
  authorId: number;

  @ApiProperty({ description: 'The ID of the publisher', example: 1 })
  @IsNumber()
  publisherId: number;

  @ApiProperty({
    description: 'The IDs of the genres',
    example: [1, 2],
    required: false,
  })
  @IsArray()
  @IsNumber({}, { each: true })
  @IsOptional()
  genreIds?: number[];
}
