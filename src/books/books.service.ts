import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';
import type { Book, CreateBookInput, UpdateBookInput } from './types/book.types';

@Injectable()
export class BooksService {
  private books: Book[] = [
    {
      id: 1,
      title: 'Pride and Prejudice',
      description: 'A novel about manners and marriage in Regency England.',
      publishedYear: 1813,
      authorId: 1,
    },
    {
      id: 2,
      title: 'A Tale of Two Cities',
      description: 'A historical novel set in London and Paris.',
      publishedYear: 1859,
      authorId: 2,
    },
    {
      id: 3,
      title: 'Adventures of Huckleberry Finn',
      description: 'A coming-of-age story on the Mississippi River.',
      publishedYear: 1884,
      authorId: 3,
    },
  ];

  constructor(private readonly authorsService: AuthorsService) {}

  findAll() {
    return this.books;
  }

  findOne(id: number) {
    const book = this.books.find((book) => book.id === id);
    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    return book;
  }

  create(book: CreateBookInput) {
    try {
      this.authorsService.findOne(book.authorId);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new NotFoundException(
          `Cannot create book: author with ID ${book.authorId} not found`,
        );
      }
      throw error;
    }

    const newBook = {
      id: this.books.length ? this.books[this.books.length - 1].id + 1 : 1,
      ...book,
    };

    this.books.push(newBook);
    return newBook;
  }

  update(id: number, bookUpdate: UpdateBookInput) {
    const bookIndex = this.books.findIndex((book) => book.id === id);

    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    if (bookUpdate.authorId !== undefined) {
      try {
        this.authorsService.findOne(bookUpdate.authorId);
      } catch (error) {
        if (error instanceof NotFoundException) {
          throw new NotFoundException(
            `Cannot update book: author with ID ${bookUpdate.authorId} not found`,
          );
        }
        throw error;
      }
    }

    this.books[bookIndex] = {
      ...this.books[bookIndex],
      ...bookUpdate,
    };

    return this.books[bookIndex];
  }

  delete(id: number) {
    const bookIndex = this.books.findIndex((book) => book.id === id);

    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    const deletedBook = this.books[bookIndex];
    this.books.splice(bookIndex, 1);

    return deletedBook;
  }
}
