import { ApiProperty } from '@nestjs/swagger';

export class Book {
  @ApiProperty({ description: 'The unique identifier of the book', example: 1 })
  id: number;

  @ApiProperty({
    description: 'The title of the book',
    example: 'Pride and Prejudice',
  })
  title: string;

  @ApiProperty({ description: 'The ID of the author', example: 1 })
  authorId: number;

  @ApiProperty({ description: 'The ID of the publisher', example: 1 })
  publisherId: number;

  @ApiProperty({ description: 'The IDs of the genres', example: [1, 2] })
  genreIds: number[];
}
