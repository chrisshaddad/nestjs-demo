import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';

export type Genre = {
  id: number;
  name: string;
};

@Injectable()
export class GenresService {
  private genres: Genre[] = [
    {
      id: 1,
      name: 'Classic',
    },
    {
      id: 2,
      name: 'Romance',
    },
    {
      id: 3,
      name: 'Adventure',
    },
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

  create(genre: CreateGenreDto) {
    const newGenre = {
      id: this.getNextId(),
      ...genre,
    };

    this.genres.push(newGenre);
    return newGenre;
  }

  update(id: number, genreUpdate: UpdateGenreDto) {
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

    this.genres.splice(genreIndex, 1);
    return genreIndex;
  }

  private getNextId() {
    return this.genres.length === 0
      ? 1
      : Math.max(...this.genres.map((genre) => genre.id)) + 1;
  }
}
