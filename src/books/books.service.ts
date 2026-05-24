import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';

@Injectable()
export class BooksService {
  private books = [
    {
      id: 1,
      title: 'Book Title',
      authorId: 1,
      publisherId: 1,
      genreIds: [1, 2],
    },
    {
      id: 2,
      title: 'Book Title 2',
      authorId: 2,
      publisherId: 2,
      genreIds: [2, 3],
    },
    {
      id: 3,
      title: 'Book Title 3',
      authorId: 3,
      publisherId: 3,
      genreIds: [3, 1],
    },
  ];

  constructor(private readonly authorsService: AuthorsService) {}

  findAll(includeAuthor?: boolean) {
    return this.books.map((book) => {
      if (includeAuthor) {
        return {
          ...book,
          author: this.authorsService.findOne(book.authorId),
        };
      }
      return { ...book };
    });
  }

  findOne(id: number, includeAuthor?: boolean) {
    const book = this.books.find((book) => book.id === id);
    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found.`);
    }
    if (includeAuthor) {
      return {
        ...book,
        author: this.authorsService.findOne(book.authorId),
      };
    }
    return { ...book };
  }

  create(book: { title: string; authorId: number; publisherId: number; genreIds: number[]}) {
    const newBook = {
      id: this.books[ this.books.length - 1].id + 1,
      ...book,
    };
    this.books.push(newBook);
    return newBook;
  }

  update(id: number, book: {title?: string, authorId?: number; publisherId?: number; genreIds?: number[]}) {
    const bookIndex = this.books.findIndex((book) => book.id === id);
    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found.`);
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
      throw new NotFoundException(`Book with ID ${id} not found.`);
    }
    this.books.splice(bookIndex, 1);
    return bookIndex;
  }
}
