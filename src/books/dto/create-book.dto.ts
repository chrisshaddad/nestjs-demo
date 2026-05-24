import { ApiProperty } from '@nestjs/swagger';

export class CreateBookDto {
  @ApiProperty({ example: 'Moby Dick' })
  title: string;

  @ApiProperty({ example: 1 })
  authorId: number;

  @ApiProperty({ example: 1 })
  publisherId: number;

  @ApiProperty({ type: [Number], example: [1, 2] })
  genreIds: number[];
}
