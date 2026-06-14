import { ApiProperty } from '@nestjs/swagger';

export class UpdatePublisherDto {
  @ApiProperty({ required: false })
  name?: string;

  @ApiProperty({ required: false })
  address?: string;
}
