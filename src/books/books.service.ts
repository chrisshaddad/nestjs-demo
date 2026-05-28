import { Injectable } from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';

@Injectable()
export class BooksService {
  private books = [
    {
      id: 1,
      title: 'Pride and Prejudice',
      authorId: 1,
    },
    {
      id: 2,
      title: 'Oliver Twist',
      authorId: 2,
    },
  ];

  constructor(private readonly authorsService: AuthorsService) {}

  findAll() {
    return this.books;
  }
}
