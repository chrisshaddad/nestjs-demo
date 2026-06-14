import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';
import { PublishersService } from '../publishers/publishers.service';
import { GenresService } from '../genres/genres.service';

@Injectable()
export class BooksService {
  private books = [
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
      genreIds: [2],
    },
    {
      id: 3,
      title: 'Adventures of Huckleberry Finn',
      authorId: 3,
      publisherId: 3,
      genreIds: [3],
    },
  ];

  constructor(
    private readonly authorsService: AuthorsService,
    private readonly publishersService: PublishersService,
    private readonly genresService: GenresService,
  ) {}

  findAll(includeAuthor: boolean) {
    if (includeAuthor) {
    return this.books.map((book) => {
      const { authorId, ...rest } = book;
      return {
        ...rest,
        author: this.authorsService.findOne(authorId),
      };
    });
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

  create(book: { title: string; authorId: number; publisherId: number; genreIds: number[] }) {
    // Validate that the author, publisher, and genre exist
    this.authorsService.findOne(book.authorId);
    this.publishersService.findOne(book.publisherId);
    book.genreIds.forEach((genreId) => {
      this.genresService.findOne(genreId);
    });

    const newBook = {
      id: this.books[this.books.length - 1].id + 1,
      ...book,
    };
    this.books.push(newBook);
    return newBook;
  }

  update(id: number, book: { title?: string; authorId?: number; publisherId?: number; genreIds?: number[] }) {
    const bookIndex = this.books.findIndex((book) => book.id === id);
    
    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    
    if (book.authorId !== undefined) {
      this.authorsService.findOne(book.authorId);
    }
    if (book.publisherId !== undefined) {
      this.publishersService.findOne(book.publisherId);
    }
    if (book.genreIds !== undefined) {
      book.genreIds.forEach((genreId) => {
        this.genresService.findOne(genreId);
      });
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

  hasGenre(genreId: number): boolean {
    return this.books.some((book) => book.genreIds.includes(genreId));
  }
}
