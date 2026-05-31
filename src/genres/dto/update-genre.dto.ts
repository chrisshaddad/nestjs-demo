import { ApiProperty } from '@nestjs/swagger';

export class UpdateGenreDto {
  @ApiProperty({ required: false })
  name?: string;

  @ApiProperty({ required: false })
  description?: string;
}
