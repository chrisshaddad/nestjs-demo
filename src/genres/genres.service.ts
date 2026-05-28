import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class GenresService {
  // Genres are simple — just id and name.
  // The many-to-many relationship lives on the Book side (book.genreIds[]).
  // This avoids storing books inside genres AND genres inside books (duplication).
  private genres = [
    { id: 1, name: 'Romance' },
    { id: 2, name: 'Drama' },
    { id: 3, name: 'Adventure' },
  ];

  findAll() {
    return this.genres;
  }

  findOne(id: number) {
    const genre = this.genres.find((g) => g.id === id);
    if (!genre) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }
    return genre;
  }

  create(genre: { name: string }) {
    const newGenre = {
      id: this.genres.length ? this.genres[this.genres.length - 1].id + 1 : 1,
      ...genre,
    };
    this.genres.push(newGenre);
    return newGenre;
  }

  update(id: number, genre: { name?: string }) {
    const index = this.genres.findIndex((g) => g.id === id);
    if (index === -1) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }
    this.genres[index] = { ...this.genres[index], ...genre };
    return this.genres[index];
  }

  delete(id: number) {
    const index = this.genres.findIndex((g) => g.id === id);
    if (index === -1) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }
    this.genres.splice(index, 1);
    return { deleted: true };
  }
}
