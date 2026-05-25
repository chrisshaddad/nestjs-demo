import { ApiProperty } from '@nestjs/swagger';

export class Genre {
  @ApiProperty({
    description: 'The unique identifier of the genre',
    example: 1,
  })
  id: number;

  @ApiProperty({ description: 'The name of the genre', example: 'Fiction' })
  name: string;
}
