import { Injectable, NotFoundException } from '@nestjs/common';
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

  findAll(includeAuthor = false) {
    if (includeAuthor) {
      return this.books.map((book) => ({
        ...book,
        author: this.authorsService.findOne(book.authorId),
      }));
    }

    return this.books;
  }

  findOne(id: number) {
    const book = this.books.find((book) => book.id === id);

    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    return book;
  }

  create(book: { title: string; authorId: number }) {
    this.authorsService.findOne(book.authorId);

    const newBook = {
      id: this.books[this.books.length - 1].id + 1,
      ...book,
    };

    this.books.push(newBook);
    return newBook;
  }

  update(id: number, book: { title?: string; authorId?: number }) {
    const bookIndex = this.books.findIndex((book) => book.id === id);

    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    if (book.authorId) {
      this.authorsService.findOne(book.authorId);
    }

    this.books[bookIndex] = {
      ...this.books[bookIndex],
      ...book,
    };

    return this.books[bookIndex];
  }

  delete(id: number) {
    const bookIndex = this.books.findIndex((book) => book.id === id);

    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    this.books.splice(bookIndex, 1);
    return bookIndex;
  }
}
