import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateBookDto {
  @ApiProperty({ example: 'Pride and Prejudice' })
  title: string;

  @ApiProperty({ example: 1 })
  authorId: number;

  @ApiProperty({ example: 1 })
  publisherId: number;

  @ApiPropertyOptional({ example: [1, 2], type: [Number] })
  genreIds?: number[];
}
