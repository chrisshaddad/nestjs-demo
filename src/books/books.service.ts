import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';
import { PublishersService } from '../publishers/publishers.service';
import { GenresService } from '../genres/genres.service';
import { Book } from './entities/book.entity';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { Author } from '../authors/entities/author.entity';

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
      title: 'Great Expectations',
      authorId: 2,
      publisherId: 2,
      genreIds: [1],
    },
  ];

  constructor(
    private readonly authorsService: AuthorsService,
    private readonly publishersService: PublishersService,
    private readonly genresService: GenresService,
  ) {}

  findAll(includeAuthor?: boolean) {
    if (includeAuthor) {
      return this.books.map((book) => {
        let author: Author | null = null;
        try {
          author = this.authorsService.findOne(book.authorId);
        } catch {
        }
        return {
          ...book,
          author: author ? { id: author.id, name: author.name } : null,
        };
      });
    }
    return this.books;
  }

  findOne(id: number, includeAuthor?: boolean) {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    if (includeAuthor) {
      let author: Author | null = null;
      try {
        author = this.authorsService.findOne(book.authorId);
      } catch {
      }
      return {
        ...book,
        author: author ? { id: author.id, name: author.name } : null,
      };
    }

    return book;
  }

  create(createBookDto: CreateBookDto): Book {
    try {
      this.authorsService.findOne(createBookDto.authorId);
    } catch {
      throw new BadRequestException(
        `Author with ID ${createBookDto.authorId} does not exist`,
      );
    }

    try {
      this.publishersService.findOne(createBookDto.publisherId);
    } catch {
      throw new BadRequestException(
        `Publisher with ID ${createBookDto.publisherId} does not exist`,
      );
    }

    if (createBookDto.genreIds) {
      for (const genreId of createBookDto.genreIds) {
        try {
          this.genresService.findOne(genreId);
        } catch {
          throw new BadRequestException(
            `Genre with ID ${genreId} does not exist`,
          );
        }
      }
    }

    const nextId =
      this.books.length > 0 ? Math.max(...this.books.map((b) => b.id)) + 1 : 1;

    const newBook: Book = {
      id: nextId,
      title: createBookDto.title,
      authorId: createBookDto.authorId,
      publisherId: createBookDto.publisherId,
      genreIds: createBookDto.genreIds || [],
    };

    this.books.push(newBook);
    return newBook;
  }

  update(id: number, updateBookDto: UpdateBookDto): Book {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    if (updateBookDto.authorId !== undefined) {
      try {
        this.authorsService.findOne(updateBookDto.authorId);
      } catch {
        throw new BadRequestException(
          `Author with ID ${updateBookDto.authorId} does not exist`,
        );
      }
    }

    if (updateBookDto.publisherId !== undefined) {
      try {
        this.publishersService.findOne(updateBookDto.publisherId);
      } catch {
        throw new BadRequestException(
          `Publisher with ID ${updateBookDto.publisherId} does not exist`,
        );
      }
    }

    if (updateBookDto.genreIds !== undefined) {
      for (const genreId of updateBookDto.genreIds) {
        try {
          this.genresService.findOne(genreId);
        } catch {
          throw new BadRequestException(
            `Genre with ID ${genreId} does not exist`,
          );
        }
      }
    }

    Object.assign(book, updateBookDto);
    return book;
  }

  delete(id: number): void {
    const index = this.books.findIndex((b) => b.id === id);
    if (index === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    this.books.splice(index, 1);
  }
}
