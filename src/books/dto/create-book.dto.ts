import { ApiProperty } from '@nestjs/swagger';

export class CreateBookDto {
  @ApiProperty()
  title!: string;

  @ApiProperty()
  authorId!: number;

  @ApiProperty()
  publisherId!: number;

  @ApiProperty({ required: false, type: [Number] })
  genreIds?: number[];

  @ApiProperty({ required: false })
  publishedYear?: number;
}
