import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';
import { GenresService } from '../genres/genres.service';
import { PublishersService } from '../publishers/publishers.service';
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
      publisherId: 1,
      genreIds: [1, 2],
    },
    {
      id: 2,
      title: 'A Tale of Two Cities',
      description: 'A historical novel set in London and Paris.',
      publishedYear: 1859,
      authorId: 2,
      publisherId: 2,
      genreIds: [2, 3],
    },
    {
      id: 3,
      title: 'Adventures of Huckleberry Finn',
      description: 'A coming-of-age story on the Mississippi River.',
      publishedYear: 1884,
      authorId: 3,
      publisherId: 3,
      genreIds: [1, 4],
    },
  ];

  constructor(
    private readonly authorsService: AuthorsService,
    private readonly publishersService: PublishersService,
    private readonly genresService: GenresService,
  ) {}

  findAll(includeAuthor = false) {
    if (!includeAuthor) {
      return this.books;
    }

    return this.books.map((book) => ({
      ...book,
      author: this.authorsService.findOne(book.authorId),
    }));
  }

  findOne(id: number) {
    const book = this.books.find((book) => book.id === id);
    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    return book;
  }

  create(book: CreateBookInput) {
    this.ensureAuthorExists(book.authorId, 'create');
    this.ensurePublisherExists(book.publisherId, 'create');
    const genreIds = this.ensureGenresExist(book.genreIds, 'create');

    const newBook = {
      id: this.books.length ? this.books[this.books.length - 1].id + 1 : 1,
      ...book,
      genreIds,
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
      this.ensureAuthorExists(bookUpdate.authorId, 'update');
    }

    if (bookUpdate.publisherId !== undefined) {
      this.ensurePublisherExists(bookUpdate.publisherId, 'update');
    }

    if (bookUpdate.genreIds !== undefined) {
      bookUpdate.genreIds = this.ensureGenresExist(bookUpdate.genreIds, 'update');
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

  private ensureAuthorExists(authorId: number, action: 'create' | 'update') {
    try {
      this.authorsService.findOne(authorId);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new NotFoundException(
          `Cannot ${action} book: author with ID ${authorId} not found`,
        );
      }
      throw error;
    }
  }

  private ensurePublisherExists(
    publisherId: number,
    action: 'create' | 'update',
  ) {
    try {
      this.publishersService.findOne(publisherId);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new NotFoundException(
          `Cannot ${action} book: publisher with ID ${publisherId} not found`,
        );
      }
      throw error;
    }
  }

  private ensureGenresExist(
    genreIds: number[],
    action: 'create' | 'update',
  ): number[] {
    const uniqueGenreIds = [...new Set(genreIds)];

    for (const genreId of uniqueGenreIds) {
      try {
        this.genresService.findOne(genreId);
      } catch (error) {
        if (error instanceof NotFoundException) {
          throw new NotFoundException(
            `Cannot ${action} book: genre with ID ${genreId} not found`,
          );
        }
        throw error;
      }
    }

    return uniqueGenreIds;
  }
}
