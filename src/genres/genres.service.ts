import { Except } from 'type-fest';
import { Injectable, NotFoundException } from '@nestjs/common';

type IGenre = {
  id: number;
  name: string;
};

@Injectable()
export class GenresService {
  private genres: IGenre[] = [
    { id: 1, name: 'Romance' },
    { id: 2, name: 'Classic' },
    { id: 3, name: 'Adventure' },
  ];

  findAll() {
    return this.genres;
  }

  findOne(id: number) {
    const genre = this.genres.find((genre) => genre.id === id);
    if (genre == null) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }
    return genre;
  }

  create(genre: Except<IGenre, 'id'>) {
    const newGenre = {
      id: this.genres[this.genres.length - 1].id + 1,
      ...genre,
    };
    this.genres.push(newGenre);
    return newGenre;
  }

  update(id: number, updateData: Partial<Except<IGenre, 'id'>>) {
    const genre = this.genres.findIndex((genre) => genre.id === id);
    if (genre == -1) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }
    this.genres[genre] = {
      ...this.genres[genre],
      ...updateData,
    };
    return this.genres[genre];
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
