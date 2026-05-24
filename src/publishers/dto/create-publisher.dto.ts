import { ApiProperty } from '@nestjs/swagger';

export class CreatePublisherDto {
  @ApiProperty({ example: 'Penguin Classics' })
  name: string;
}
