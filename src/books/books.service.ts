import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';
import { PublishersService } from '../publishers/publishers.service';

@Injectable()
export class BooksService {
  // Each book stores authorId and publisherId as foreign-key-style references.
  // genreIds is an array because a book can belong to many genres.
  private books = [
    {
      id: 1,
      title: 'Pride and Prejudice',
      authorId: 1,
      publisherId: 1,
      genreIds: [1],
    },
    {
      id: 2,
      title: 'Oliver Twist',
      authorId: 2,
      publisherId: 2,
      genreIds: [2],
    },
    {
      id: 3,
      title: 'The Adventures of Tom Sawyer',
      authorId: 3,
      publisherId: 1,
      genreIds: [1, 3],
    },
  ];

  constructor(
    private readonly authorsService: AuthorsService,
    private readonly publishersService: PublishersService,
  ) {}

  findAll(includeAuthor = false) {
    // When includeAuthor is true we look up the full author object and embed it.
    // Otherwise we just return the raw book data.
    if (!includeAuthor) {
      return this.books;
    }
    return this.books.map((book) => {
      const author = this.authorsService.findOne(book.authorId);
      return { ...book, author };
    });
  }

  findOne(id: number) {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    return book;
  }

  create(book: {
    title: string;
    authorId: number;
    publisherId: number;
    genreIds?: number[];
  }) {
    // Validate that the referenced author and publisher actually exist before creating the book.
    this.authorsService.findOne(book.authorId); // throws NotFoundException if missing
    this.publishersService.findOne(book.publisherId); // throws NotFoundException if missing

    const newBook = {
      id: this.books.length ? this.books[this.books.length - 1].id + 1 : 1,
      genreIds: [],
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
    const index = this.books.findIndex((b) => b.id === id);
    if (index === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    this.books[index] = { ...this.books[index], ...book };
    return this.books[index];
  }

  delete(id: number) {
    const index = this.books.findIndex((b) => b.id === id);
    if (index === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    this.books.splice(index, 1);
    return { deleted: true };
  }
}
