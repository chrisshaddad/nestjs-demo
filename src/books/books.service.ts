import { Injectable, NotFoundException } from '@nestjs/common';

import { GenresService } from '../genres/genres.service';
import { AuthorsService } from '../authors/authors.service';
import { PublishersService } from '../publishers/publishers.service';

export interface Book {
  id: number;
  title: string;
  authorId: number;
  publisherId: number;
  description?: string;
  genreIds?: number[];
}

@Injectable()
export class BooksService {
  private books: Book[] = [
    {
      id: 1,
      title: 'Pride and Prejudice',
      description: 'A romantic novel of manners written by Jane Austen.',
      authorId: 1,
      publisherId: 1,
      genreIds: [2, 4],
    },
    {
      id: 2,
      title: 'Sense and Sensibility',
      description:
        'A novel about two sisters and their romantic relationships.',
      authorId: 1,
      publisherId: 1,
      genreIds: [2, 4],
    },
    {
      id: 3,
      title: 'Great Expectations',
      description: 'A coming-of-age novel about an orphan named Pip.',
      authorId: 2,
      publisherId: 2,
      genreIds: [1, 3, 4], 
    },
    {
      id: 4,
      title: 'A Tale of Two Cities',
      description:
        'A historical novel set in London and Paris during the French Revolution.',
      authorId: 2,
      publisherId: 2,
      genreIds: [1, 3, 4],
    },
    {
      id: 5,
      title: 'The Adventures of Tom Sawyer',
      description:
        'A novel about a young boy growing up along the Mississippi River.',
      authorId: 3,
      publisherId: 3,
      genreIds: [1, 5],
    },
  ];

  constructor(
    private readonly authorsService: AuthorsService,
    private readonly publishersService: PublishersService,
    private readonly genresService: GenresService,
  ) {}

  findAll(includeAuthor?: boolean) {
    if (!includeAuthor) {
      return this.books;
    }

    return this.books.map((book) => {
      const author = this.authorsService.findOne(book.authorId);
      return {
        id: book.id,
        title: book.title,
        description: book.description,
        authorId: book.authorId,
        publisherId: book.publisherId,
        genreIds: book.genreIds,
        author: {
          id: author.id,
          name: author.name,
        },
      };
    });
  }

  findOne(id: number, includeAuthor?: boolean) {
    const book = this.books.find((book) => book.id === id);

    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    if (!includeAuthor) {
      return book;
    }

    const author = this.authorsService.findOne(book.authorId);
    
    return {
      id: book.id,
      title: book.title,
      description: book.description,
      authorId: book.authorId,
      publisherId: book.publisherId,
      genreIds: book.genreIds,
      author: {
        id: author.id,
        name: author.name,
      },
    };
  }

  create(book: Omit<Book, 'id'>) {
    this.authorsService.findOne(book.authorId);
    this.publishersService.findOne(book.publisherId);
    
    if (book.genreIds && book.genreIds.length > 0) {
      book.genreIds.forEach((genreId) => {
        this.genresService.findOne(genreId);
      });
    }

    const newBook = {
      id: this.books.length + 1,
      ...book,
      genreIds: book.genreIds || [],
    };

    this.books.push(newBook);

    return newBook;
  }

  update(id: number, bookUpdate: Partial<Pick<Book, 'title' | 'description'>>) {
    const bookIndex = this.books.findIndex((book) => book.id === id);

    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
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

    this.books.splice(bookIndex, 1);

    return {
      message: 'Book deleted successfully',
    };
  }
}
