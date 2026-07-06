import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';
import { PublishersService } from '../publishers/publishers.service';
import { GenresService } from '../genres/genres.service';

type Book = {
  id: number;
  title: string;
  authorId: number;
  publisherId: number;
  genreIds: number[];
};

@Injectable()
export class BooksService {
  private books: Book[] = [
    {
      id: 1,
      title: 'Pride and Prejudice',
      authorId: 1,
      publisherId: 1,
      genreIds: [1, 3],
    },
    {
      id: 2,
      title: 'Oliver Twist',
      authorId: 2,
      publisherId: 2,
      genreIds: [1, 3],
    },
  ];

  constructor(
    private readonly authorsService: AuthorsService,
    private readonly publishersService: PublishersService,
    private readonly genresService: GenresService,
  ) {}

  findAll(includeAuthor = false) {
    return this.books.map((book) => this.formatBook(book, includeAuthor));
  }

  findOne(id: number, includeAuthor = false) {
    const book = this.books.find((book) => book.id === id);

    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    return this.formatBook(book, includeAuthor);
  }

  create(book: {
    title: string;
    authorId: number;
    publisherId: number;
    genreIds: number[];
  }) {
    this.authorsService.findOne(book.authorId);
    this.publishersService.findOne(book.publisherId);
    this.genresService.findMany(book.genreIds);

    const newBook = {
      id: this.books.length ? this.books[this.books.length - 1].id + 1 : 1,
      ...book,
    };

    this.books.push(newBook);
    return this.formatBook(newBook, true);
  }

  update(
    id: number,
    bookUpdate: {
      title?: string;
      authorId?: number;
      publisherId?: number;
      genreIds?: number[];
    },
  ) {
    const bookIndex = this.books.findIndex((book) => book.id === id);

    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    if (bookUpdate.authorId) {
      this.authorsService.findOne(bookUpdate.authorId);
    }

    if (bookUpdate.publisherId) {
      this.publishersService.findOne(bookUpdate.publisherId);
    }

    if (bookUpdate.genreIds) {
      this.genresService.findMany(bookUpdate.genreIds);
    }

    this.books[bookIndex] = {
      ...this.books[bookIndex],
      ...bookUpdate,
    };

    return this.formatBook(this.books[bookIndex], true);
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

  private formatBook(book: Book, includeAuthor: boolean) {
    const publisher = this.publishersService.findOne(book.publisherId);
    const genres = this.genresService.findMany(book.genreIds);

    const formattedBook: {
      id: number;
      title: string;
      authorId?: number;
      author?: unknown;
      publisher: unknown;
      genres: unknown[];
    } = {
      id: book.id,
      title: book.title,
      authorId: book.authorId,
      publisher,
      genres,
    };

    if (includeAuthor) {
      formattedBook.author = this.authorsService.findOne(book.authorId);
      delete formattedBook.authorId;
    }

    return formattedBook;
  }
}