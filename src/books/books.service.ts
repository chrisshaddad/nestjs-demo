import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';
import { PublishersService } from 'src/publishers/publishers.service';
import { GenresService } from 'src/genres/genres.service';

@Injectable()
export class BooksService {
  private books : {
    id: number;
    title: string;
    authorId: number;
    publisherId: number | null;
    genreIds: number[];
  }[] = [
    {
      id: 1,
      title: 'Pride and Prejudice',
      authorId: 1,
      publisherId: null,
      genreIds: [],
    },
    {
      id: 2,
      title: 'Oliver Twist',
      authorId: 2,
      publisherId: null,
      genreIds: [],
    },
    {
      id: 3,
      title: 'The Adventures of Tom Sawyer',
      authorId: 3,
      publisherId: null,
      genreIds: [],
    },
  ];

  constructor(
    private readonly authorsService: AuthorsService,
    private readonly publishersService: PublishersService,
    private readonly genresService: GenresService,
  ) {}

  findAll(includeAuthor?: boolean) {
    return this.books.map((book) => {
      if (includeAuthor) {
        const author = this.authorsService.findOne(book.authorId);
        return { ...book, author };
      }
      return book;
    });
  }

  findOne(id: number) {
    const book = this.books.find((b) => b.id === id);
    if (!book) throw new NotFoundException(`Book with ID ${id} not found`);
    return book;
  }

  create(book: { title: string; authorId: number }) {
    const newBook = {
      id: this.books.length ? this.books[this.books.length - 1].id + 1 : 1,
      publisherId: null,
      genreIds: [],
      ...book,
    };
    this.books.push(newBook);
    return newBook;
  }

  update(id: number, book: { title?: string; authorId?: number }) {
    const index = this.books.findIndex((b) => b.id === id);
    if (index === -1) throw new NotFoundException(`Book with ID ${id} not found`);
    this.books[index] = { ...this.books[index], ...book };
    return this.books[index];
  }

  delete(id: number) {
    const index = this.books.findIndex((b) => b.id === id);
    if (index === -1) throw new NotFoundException(`Book with ID ${id} not found`);
    this.books.splice(index, 1);
  }

  setPublisher(id: number, publisherId: number) {
  const index = this.books.findIndex((b) => b.id === id);
  if (index === -1) throw new NotFoundException(`Book with ID ${id} not found`);
  this.publishersService.findOne(publisherId); // throws if not found
  this.books[index].publisherId = publisherId;
  return this.books[index];
  }

  addGenre(id: number, genreId: number) {
  const index = this.books.findIndex((b) => b.id === id);
  if (index === -1) throw new NotFoundException(`Book with ID ${id} not found`);
  this.genresService.findOne(genreId); // throws if not found
  if (!this.books[index].genreIds.includes(genreId)) {
    this.books[index].genreIds.push(genreId);
  }
  return this.books[index];
}


  removeGenre(id: number, genreId: number) {
    const index = this.books.findIndex((b) => b.id === id);
    if (index === -1) throw new NotFoundException(`Book with ID ${id} not found`);
    this.books[index].genreIds = this.books[index].genreIds.filter((g) => g !== genreId);
    return this.books[index];
  }
}
