import { ApiProperty } from '@nestjs/swagger';

export class CreateBookDto {
  @ApiProperty({ example: 'Pride and Prejudice' })
  title: string;

  @ApiProperty({ example: 1 })
  authorId: number;

  @ApiProperty({ example: 1 })
  publisherId: number;

  @ApiProperty({ example: [1, 4] })
  genreIds: number[];
}
