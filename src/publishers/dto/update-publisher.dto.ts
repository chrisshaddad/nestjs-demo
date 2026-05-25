import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdatePublisherDto {
  @ApiPropertyOptional({ example: 'Penguin Classics' })
  name?: string;
}
