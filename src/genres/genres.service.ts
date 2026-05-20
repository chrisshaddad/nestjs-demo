import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class GenresService {
  private genres = [
    { id: 1, name: 'Romance' },
    { id: 2, name: 'Classic Fiction' },
    { id: 3, name: 'Mystery' },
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

  create(genre: { name: string }) {
    const nextId = this.genres.length > 0 ? this.genres[this.genres.length - 1].id + 1 : 1;
    const newGenre = {
      ...genre,
      id: nextId, 
    };
    this.genres.push(newGenre);
    return newGenre;
  }




  update(id: number, genreUpdate: { name?: string }) {
    const index = this.genres.findIndex((genre) => genre.id === id);
    if (index === -1) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }
    this.genres[index] = { ...this.genres[index], ...genreUpdate };
    return this.genres[index];
  }

  delete(id: number) {
    const index = this.genres.findIndex((genre) => genre.id === id);
    if (index === -1) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }
    this.genres.splice(index, 1);
    return index;
  }
}