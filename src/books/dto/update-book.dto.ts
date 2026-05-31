import { ApiProperty } from '@nestjs/swagger';

export class UpdateBookDto {
  @ApiProperty({ required: false })
  title?: string;

  @ApiProperty({ required: false })
  authorId?: number;

  @ApiProperty({ required: false })
  publisherId?: number;

  @ApiProperty({ required: false, type: [Number] })
  genreIds?: number[];

  @ApiProperty({ required: false })
  publishedYear?: number;
}
