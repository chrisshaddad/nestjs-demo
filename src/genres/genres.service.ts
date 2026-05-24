import { Injectable, NotFoundException } from '@nestjs/common';
import { BooksService } from '../books/books.service';

@Injectable()
export class GenresService {
  private genres = [
    { id: 1, name: 'Fiction' },
    { id: 2, name: 'Non-fiction' },
    { id: 3, name: 'Biography' },
  ];

  constructor(private readonly booksService: BooksService) {}

  findAll() {
    return this.genres;
  }

  findOne(id: number) {
    const genre = this.genres.find((g) => g.id === id);
    if (!genre) {
      throw new NotFoundException(`Genre with ID ${id} not found.`);
    }
    return genre;
  }

  create(genre: { name: string }) {
    const last = this.genres[this.genres.length - 1];
    const newGenre = {
      id: last ? last.id + 1 : 1,
      ...genre,
    };
    this.genres.push(newGenre);
    return newGenre;
  }

  update(id: number, genre: { name?: string }) {
    const genreIndex = this.genres.findIndex((g) => g.id === id);
    if (genreIndex === -1) {
      throw new NotFoundException(`Genre with ID ${id} not found.`);
    }
    this.genres[genreIndex] = {
      ...this.genres[genreIndex],
      ...genre,
    };
    return this.genres[genreIndex];
  }

  delete(id: number) {
    const genreIndex = this.genres.findIndex((g) => g.id === id);
    if (genreIndex === -1) {
      throw new NotFoundException(`Genre with ID ${id} not found.`);
    }
    const books = this.booksService
      .findAll()
      .filter((book) => (book.genreIds ?? []).includes(id));
    books.forEach((book) => {
      const genreIds = book.genreIds ?? [];
      this.booksService.update(book.id, {
        genreIds: genreIds.filter((genreId) => genreId !== id),
      });
    });
    this.genres.splice(genreIndex, 1);
    return genreIndex;
  }
}
