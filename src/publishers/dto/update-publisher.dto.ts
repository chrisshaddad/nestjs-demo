import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdatePublisherDto {
  @ApiPropertyOptional()
  name!: string;
}
