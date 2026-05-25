import { ApiProperty } from '@nestjs/swagger';

export class Author {
  @ApiProperty({
    description: 'The unique identifier of the author',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'The name of the author',
    example: 'Jane Austen',
  })
  name: string;

  @ApiProperty({
    description: 'The email address of the author',
    example: 'jane.austen@example.com',
  })
  email: string;
}
