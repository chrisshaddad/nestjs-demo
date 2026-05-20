import { ApiProperty } from '@nestjs/swagger';

export class CreatePublisherDto {
  @ApiProperty({ example: 'Penguin Books' })
  name: string;
}
