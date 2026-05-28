import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateBookDto {
  @ApiPropertyOptional()
  title?: string;

  @ApiPropertyOptional({ description: 'ID of the author' })
  authorId?: number;

  @ApiPropertyOptional({ description: 'ID of the publisher' })
  publisherId?: number;

  @ApiPropertyOptional({ description: 'List of genre IDs' })
  genreIds?: number[];
}
