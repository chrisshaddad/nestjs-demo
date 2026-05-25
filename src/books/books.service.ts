import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';
import { GenresService } from '../genres/genres.service';
import { PublishersService } from '../publishers/publishers.service';
import { Book, BookWithAuthor } from './book.interface';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  private books: Book[] = [
    {
      id: 1,
      title: 'Pride and Prejudice',
      authorId: 1,
      publisherId: 1,
      genreIds: [1],
    },
    {
      id: 2,
      title: 'The Adventures of Tom Sawyer',
      authorId: 3,
      publisherId: 2,
      genreIds: [2, 3],
    },
  ];

  constructor(
    private readonly authorsService: AuthorsService,
    private readonly publishersService: PublishersService,
    private readonly genresService: GenresService,
  ) {}

  findAll(includeAuthor = false): Book[] | BookWithAuthor[] {
    if (!includeAuthor) {
      return this.books;
    }
    return this.books.map((book) => this.withAuthor(book));
  }

  findOne(id: number, includeAuthor = false): Book | BookWithAuthor {
    const book = this.books.find((book) => book.id === id);
    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    return includeAuthor ? this.withAuthor(book) : book;
  }

  create(book: CreateBookDto) {
    this.validateBookReferences(book);

    const newBook = {
      id: this.getNextId(),
      ...book,
    };
    this.books.push(newBook);
    return newBook;
  }

  update(id: number, bookUpdate: UpdateBookDto) {
    const bookIndex = this.books.findIndex((book) => book.id === id);
    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    const updatedBook = {
      ...this.books[bookIndex],
      ...bookUpdate,
    };
    this.validateBookReferences(updatedBook);

    this.books[bookIndex] = updatedBook;
    return updatedBook;
  }

  delete(id: number) {
    const bookIndex = this.books.findIndex((book) => book.id === id);
    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    this.books.splice(bookIndex, 1);
    return bookIndex;
  }

  private validateBookReferences(book: CreateBookDto) {
    if (!Array.isArray(book.genreIds)) {
      throw new BadRequestException('genreIds must be an array');
    }

    this.authorsService.findOne(book.authorId);
    this.publishersService.findOne(book.publisherId);
    book.genreIds.forEach((genreId) => this.genresService.findOne(genreId));
  }

  private withAuthor(book: Book): BookWithAuthor {
    return {
      ...book,
      author: this.authorsService.findOne(book.authorId),
    };
  }

  private getNextId() {
    const lastBook = this.books[this.books.length - 1];
    return lastBook ? lastBook.id + 1 : 1;
  }
}
