import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class GenresService {
  private genres = [
    { id: 1, name: 'Fiction' },
    { id: 2, name: 'Classic' },
    { id: 3, name: 'Adventure' },
  ];

  findAll() {
    return this.genres;
  }

  findOne(id: number) {
    const genre = this.genres.find((g) => g.id === id);
    if (!genre) throw new NotFoundException(`Genre with ID ${id} not found`);
    return genre;
  }

  create(data: { name: string }) {
    const newGenre = {
      id: this.genres.length ? this.genres[this.genres.length - 1].id + 1 : 1,
      ...data,
    };
    this.genres.push(newGenre);
    return newGenre;
  }

  update(id: number, data: { name?: string }) {
    const index = this.genres.findIndex((g) => g.id === id);
    if (index === -1) throw new NotFoundException(`Genre with ID ${id} not found`);
    this.genres[index] = { ...this.genres[index], ...data };
    return this.genres[index];
  }

  delete(id: number) {
    const index = this.genres.findIndex((g) => g.id === id);
    if (index === -1) throw new NotFoundException(`Genre with ID ${id} not found`);
    this.genres.splice(index, 1);
  }
}