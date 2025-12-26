import { Except } from 'type-fest';
import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';
import type { IAuthor, IBook } from 'src/types';

@Injectable()
export class BooksService {
  private books: IBook[] = [
    {
      id: 1,
      title: 'Pride and Prejudice',
      authorId: 1,
      publisherId: 1,
      genreIds: [1, 2],
    },
    {
      id: 2,
      title: 'Great Expectations',
      authorId: 2,
      publisherId: 2,
      genreIds: [2, 3],
    },
    {
      id: 3,
      title: 'Adventures of Huckleberry Finn',
      authorId: 3,
      publisherId: 3,
      genreIds: [],
    },
  ];

  constructor(private readonly authorsService: AuthorsService) {}

  findAll(includeAuthor?: boolean) {
    if (includeAuthor !== true) {
      return this.books;
    }

    return this.books.map((book) => {
      const author = this.authorsService.findOne(book.authorId);

      if (author == null) {
        throw new NotFoundException(
          `Author with ID ${book.authorId} not found`,
        );
      }

      return {
        ...book,
        author: {
          id: author.id,
          name: author.name,
        },
      } satisfies IBook & {
        author: Pick<IAuthor, 'id' | 'name'>;
      };
    });
  }

  findOne(id: number) {
    const book = this.books.find((book) => book.id === id);
    if (book == null) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    return book;
  }

  create(book: Except<IBook, 'id'>) {
    const newBook: IBook = {
      id: this.books[this.books.length - 1].id + 1,
      ...book,
    };
    this.books.push(newBook);
    return newBook;
  }

  update(id: number, book: Partial<Except<IBook, 'id'>>) {
    const bookIndex = this.books.findIndex((book) => book.id === id);

    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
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
    const deletedBook = this.books[bookIndex];
    this.books.splice(bookIndex, 1);
    return deletedBook;
  }
}
