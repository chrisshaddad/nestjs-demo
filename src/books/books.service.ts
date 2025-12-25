import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';
import { PublishersService } from 'src/publishers/publishers.service';
import { GenresService } from 'src/genres/genres.service';

@Injectable()
export class BooksService {
  private books: {
    id: number;
    title: string;
    authorId: number;
    publisherId?: number;
    genreIds?: number[];
  }[] = [
    {
      id: 1,
      title: 'Clean Code',
      authorId: 1,
      publisherId: 1,
      genreIds: [1],
    },
    {
      id: 2,
      title: 'How to build a billion dollars app',
      authorId: 2,
      publisherId: 2,
      genreIds: [1, 2],
    },
  ];

  constructor(
    private readonly authorsService: AuthorsService,
    private readonly publishersService: PublishersService,
    @Inject(forwardRef(() => GenresService))
    private readonly genresService: GenresService,
  ) {}

  findAll(includeAuthor = false) {
    if (!includeAuthor) return this.books;
    return this.books.map((book) => {
      const author = this.authorsService.findOne(book.authorId);
      return {
        ...book,
        author,
      };
    });
  }

  findOne(id: number) {
    const book = this.books.find((book) => book.id === id);
    if (!book)
      throw new NotFoundException(`Book with the ID: ${id} is not found`);
    return book;
  }

  create(book: {
    title: string;
    authorId: number;
    publisherId?: number;
    genreIds?: number[];
  }) {
    this.authorsService.findOne(book.authorId);
    if (book.publisherId !== undefined) {
      this.publishersService.findOne(book.publisherId);
    }
    if (book.genreIds) {
      for (const genreId of book.genreIds) {
        this.genresService.findOne(genreId);
      }
    }
    const newBook = {
      id: this.books[this.books.length - 1].id + 1,
      ...book,
    };

    this.books.push(newBook);
    return newBook;
  }

  update(
    id: number,
    book: {
      title?: string;
      authorId?: number;
      publisherId?: number;
      genreIds?: number[];
    },
  ) {
    const bookIndex = this.books.findIndex((b) => b.id === id);
    if (bookIndex === -1) {
      throw new NotFoundException(`The book with the id: ${id} is not found`);
    }
    if (book.authorId !== undefined) {
      this.authorsService.findOne(book.authorId);
    }
    if (book.publisherId !== undefined) {
      this.publishersService.findOne(book.publisherId);
    }
    if (book.genreIds) {
      for (const genreId of book.genreIds) {
        this.genresService.findOne(genreId);
      }
    }
    this.books[bookIndex] = {
      ...this.books[bookIndex],
      ...book,
    };
    return this.books[bookIndex];
  }

  delete(id: number) {
    const bookIndex = this.books.findIndex((book) => book.id === id);
    if (bookIndex === -1)
      throw new NotFoundException(`The book with the id: ${id} is not found`);
    this.books.splice(bookIndex, 1);
    return bookIndex;
  }

  hasGenre(genreId: number): boolean {
    return this.books.some((book) => book.genreIds?.includes(genreId));
  }
}
