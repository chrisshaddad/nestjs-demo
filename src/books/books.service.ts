import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';
import { GenresService } from '../genres/genres.service';
import { PublishersService } from '../publishers/publishers.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

export type Book = {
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
      genreIds: [1, 2],
    },
    {
      id: 2,
      title: 'Great Expectations',
      authorId: 2,
      publisherId: 2,
      genreIds: [1],
    },
    {
      id: 3,
      title: 'Adventures of Huckleberry Finn',
      authorId: 3,
      publisherId: 3,
      genreIds: [1, 3],
    },
  ];

  constructor(
    private readonly authorsService: AuthorsService,
    private readonly publishersService: PublishersService,
    private readonly genresService: GenresService,
  ) {}

  findAll(includeAuthor = false) {
    return this.books.map((book) => this.toResponse(book, includeAuthor));
  }

  findOne(id: number, includeAuthor = false) {
    const book = this.findBook(id);
    return this.toResponse(book, includeAuthor);
  }

  create(book: CreateBookDto) {
    this.validateReferences(book);

    const newBook = {
      id: this.getNextId(),
      genreIds: [],
      ...book,
    };

    this.books.push(newBook);
    return this.toResponse(newBook);
  }

  update(id: number, bookUpdate: UpdateBookDto) {
    const bookIndex = this.books.findIndex((book) => book.id === id);

    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    this.validateReferences(bookUpdate);

    this.books[bookIndex] = {
      ...this.books[bookIndex],
      ...bookUpdate,
    };

    return this.toResponse(this.books[bookIndex]);
  }

  delete(id: number) {
    const bookIndex = this.books.findIndex((book) => book.id === id);

    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    this.books.splice(bookIndex, 1);
    return bookIndex;
  }

  private findBook(id: number) {
    const book = this.books.find((book) => book.id === id);

    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    return book;
  }

  private validateReferences(book: UpdateBookDto) {
    if (book.authorId !== undefined) {
      this.authorsService.findOne(book.authorId);
    }

    if (book.publisherId !== undefined) {
      this.publishersService.findOne(book.publisherId);
    }

    book.genreIds?.forEach((genreId) => this.genresService.findOne(genreId));
  }

  private toResponse(book: Book, includeAuthor = false) {
    const response = {
      ...book,
      publisher: this.publishersService.findOne(book.publisherId),
      genres: book.genreIds.map((genreId) =>
        this.genresService.findOne(genreId),
      ),
    };

    if (!includeAuthor) {
      return response;
    }

    return {
      ...response,
      author: this.authorsService.findOne(book.authorId),
    };
  }

  private getNextId() {
    return this.books.length === 0
      ? 1
      : Math.max(...this.books.map((book) => book.id)) + 1;
  }
}
