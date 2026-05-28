import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateBookDto {
  @ApiProperty()
  title!: string;

  @ApiProperty({ description: 'ID of the author' })
  authorId!: number;

  @ApiProperty({ description: 'ID of the publisher' })
  publisherId!: number;

  @ApiPropertyOptional({ description: 'List of genre IDs' })
  genreIds?: number[];
}
