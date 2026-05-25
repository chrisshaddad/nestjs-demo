import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateGenreDto {
  @ApiPropertyOptional({ example: 'Classic Literature' })
  name?: string;
}
