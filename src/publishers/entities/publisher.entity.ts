import { ApiProperty } from '@nestjs/swagger';

export class Publisher {
  @ApiProperty({
    description: 'The unique identifier of the publisher',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'The name of the publisher',
    example: 'Penguin Books',
  })
  name: string;

  @ApiProperty({
    description: 'The country where the publisher is located',
    example: 'United Kingdom',
    required: false,
  })
  country?: string;
}
