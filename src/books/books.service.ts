import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';
import { PublishersService } from '../publishers/publishers.service';
import { GenresService } from '../genres/genres.service';
import { Book } from './entities/book.entity';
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
      genreIds: [1, 2, 4],
      publishedYear: 1813,
    },
    {
      id: 2,
      title: 'Great Expectations',
      authorId: 2,
      publisherId: 2,
      genreIds: [1, 4],
      publishedYear: 1861,
    },
    {
      id: 3,
      title: 'Adventures of Huckleberry Finn',
      authorId: 3,
      publisherId: 3,
      genreIds: [1, 3],
      publishedYear: 1884,
    },
  ];

  constructor(
    private readonly authorsService: AuthorsService,
    private readonly publishersService: PublishersService,
    private readonly genresService: GenresService,
  ) {}

  findAll(includeAuthor: boolean = false) {
    if (!includeAuthor) {
      return this.books;
    }

    return this.books.map((book) => {
      const author = this.authorsService.findOne(book.authorId);
      return {
        id: book.id,
        title: book.title,
        author,
        authorId: book.authorId,
        publisherId: book.publisherId,
        genreIds: book.genreIds,
        publishedYear: book.publishedYear,
      };
    });
  }

  findOne(id: number) {
    const book = this.books.find((book) => book.id === id);
    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    return book;
  }

  create(createBookDto: CreateBookDto) {
    this.authorsService.findOne(createBookDto.authorId);
    this.publishersService.findOne(createBookDto.publisherId);

    if (createBookDto.genreIds && createBookDto.genreIds.length > 0) {
      this.genresService.findByIds(createBookDto.genreIds);
    }

    const newBook: Book = {
      id: this.books.length ? this.books[this.books.length - 1].id + 1 : 1,
      ...createBookDto,
    };
    this.books.push(newBook);
    return newBook;
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    const bookIndex = this.books.findIndex((book) => book.id === id);
    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    if (updateBookDto.authorId !== undefined) {
      this.authorsService.findOne(updateBookDto.authorId);
    }

    if (updateBookDto.publisherId !== undefined) {
      this.publishersService.findOne(updateBookDto.publisherId);
    }

    if (
      updateBookDto.genreIds !== undefined &&
      updateBookDto.genreIds.length > 0
    ) {
      this.genresService.findByIds(updateBookDto.genreIds);
    }

    this.books[bookIndex] = {
      ...this.books[bookIndex],
      ...updateBookDto,
    };

    return this.books[bookIndex];
  }

  delete(id: number) {
    const bookIndex = this.books.findIndex((book) => book.id === id);
    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    const [deletedBook] = this.books.splice(bookIndex, 1);
    return deletedBook;
  }
}
