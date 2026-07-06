import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class GenresService {
  private genres = [
    { id: 1, name: 'Classic' },
    { id: 2, name: 'Adventure' },
    { id: 3, name: 'Drama' },
    { id: 4, name: 'Fantasy' },
  ];

  findAll() {
    return this.genres;
  }

  findOne(id: number) {
    const genre = this.genres.find((genre) => genre.id === id);

    if (!genre) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }

    return genre;
  }

  findMany(ids: number[]) {
    return ids.map((id) => this.findOne(id));
  }

  create(genre: { name: string }) {
    const newGenre = {
      id: this.genres.length ? this.genres[this.genres.length - 1].id + 1 : 1,
      ...genre,
    };

    this.genres.push(newGenre);
    return newGenre;
  }

  update(id: number, genreUpdate: { name?: string }) {
    const genreIndex = this.genres.findIndex((genre) => genre.id === id);

    if (genreIndex === -1) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }

    this.genres[genreIndex] = {
      ...this.genres[genreIndex],
      ...genreUpdate,
    };

    return this.genres[genreIndex];
  }

  delete(id: number) {
    const genreIndex = this.genres.findIndex((genre) => genre.id === id);

    if (genreIndex === -1) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }

    const deletedGenre = this.genres[genreIndex];
    this.genres.splice(genreIndex, 1);

    return deletedGenre;
  }
}