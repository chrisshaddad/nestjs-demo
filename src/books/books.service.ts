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

type BookWithAuthor = {
  id: number;
  title: string;
  publisherId: number;
  genreIds: number[];
  author: {
    id: number;
    name: string;
    email: string;
  };
};

@Injectable()
export class BooksService {
  private books: Book[] = [
    { id: 1, title: '1984', authorId: 1, publisherId: 1, genreIds: [1] },
    { id: 2, title: 'Brave New World', authorId: 2, publisherId: 2, genreIds: [2] },
    { id: 3, title: 'Fahrenheit 451', authorId: 3, publisherId: 3, genreIds: [3] },
  ];

  constructor(
    private readonly authorsService: AuthorsService,
    private readonly publishersService: PublishersService,
    private readonly genresService: GenresService,
  ) { }

  private validateGenreIds(genreIds: number[]) {
    for (const gid of genreIds) {
      this.genresService.findOne(gid); // throws if not found
    }
  }

  findAll(includeAuthor = false): Book[] | BookWithAuthor[] {
    if (!includeAuthor) return this.books;

    return this.books.map((book) => ({
      id: book.id,
      title: book.title,
      publisherId: book.publisherId,
      genreIds: book.genreIds,
      author: this.authorsService.findOne(book.authorId),
    }));
  }

  findByAuthor(authorId: number): Book[] {
    return this.books.filter((book) => book.authorId === authorId);
  }

  // IMPORTANT: keep this returning Book only (so update/delete can safely use it)
  findOne(id: number): Book {
    const book = this.books.find((b) => b.id === id);
    if (!book) throw new NotFoundException('Book not found');
    return book;
  }

  findOneWithAuthor(id: number): BookWithAuthor {
    const book = this.findOne(id);
    return {
      id: book.id,
      title: book.title,
      publisherId: book.publisherId,
      genreIds: book.genreIds,
      author: this.authorsService.findOne(book.authorId),
    };
  }

  create(
    title: string,
    authorId: number,
    publisherId: number,
    genreIds: number[],
  ): Book {
    // validate references (throws if not found)
    this.authorsService.findOne(authorId);
    this.publishersService.findOne(publisherId);
    this.validateGenreIds(genreIds ?? []);

    const nextId =
      this.books.length === 0 ? 1 : Math.max(...this.books.map((b) => b.id)) + 1;

    const newBook: Book = {
      id: nextId,
      title,
      authorId,
      publisherId,
      genreIds: genreIds ?? [],
    };

    this.books.push(newBook);
    return newBook;
  }

  update(
    id: number,
    title: string,
    authorId: number,
    publisherId: number,
    genreIds: number[],
  ): Book {
    const book = this.findOne(id);

    // validate references (throws if not found)
    this.authorsService.findOne(authorId);
    this.publishersService.findOne(publisherId);
    this.validateGenreIds(genreIds ?? []);

    book.title = title;
    book.authorId = authorId;
    book.publisherId = publisherId;
    book.genreIds = genreIds ?? [];

    return book;
  }

  delete(id: number): { deletedId: number } {
    const index = this.books.findIndex((b) => b.id === id);
    if (index === -1) throw new NotFoundException('Book not found');

    this.books.splice(index, 1);
    return { deletedId: id };
  }
}
