import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';

export interface Book {
  id: number;
  title: string;
  authorId: number;
  publisherId: number;
  genreIds: number[];
}

@Injectable()
export class BooksService {
  private books: Book[] = [
    {
      id: 1,
      title: 'Book1',
      authorId: 1,
      publisherId: 1,
      genreIds: [1],
    },
  ];

  constructor(private readonly authorsService: AuthorsService) {}

  findAll(includeAuthor?: boolean) {
    if (includeAuthor) {
      return this.books.map((book) => ({
        ...book,
        author: this.authorsService.findOne(book.authorId),
      }));
    }

    return this.books;
  }

  findOne(id: number, includeAuthor?: boolean) {
    const book = this.books.find((book) => book.id === id);

    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    if (includeAuthor) {
      return {
        ...book,
        author: this.authorsService.findOne(book.authorId),
      };
    }

    return book;
  }

  create(book: { title: string; authorId: number; publisherId: number; genreIds: number[] }) {
    const nextId = this.books.length > 0 ? this.books[this.books.length - 1].id + 1 : 1;
    
    const uniqueGenreIds = [...new Set(book.genreIds)];

    const newBook = {
      ...book,
      genreIds: uniqueGenreIds,
      id: nextId,               
    };

    this.books.push(newBook);
    return newBook;
  }

    update(
    id: number,
    bookUpdate: { title?: string; authorId?: number; publisherId?: number; genreIds?: number[] },
  ) {
    const bookIndex = this.books.findIndex((book) => book.id === id);

    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    const updatedGenreIds = bookUpdate.genreIds 
      ? [...new Set(bookUpdate.genreIds)] 
      : this.books[bookIndex].genreIds;

    this.books[bookIndex] = {
      ...this.books[bookIndex],
      ...bookUpdate,
      genreIds: updatedGenreIds,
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