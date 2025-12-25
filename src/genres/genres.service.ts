import { Injectable, NotFoundException } from '@nestjs/common';

export interface Genre {
  id: number;
  name: string;
}

@Injectable()
export class GenresService {
  private genres: Genre[] = [
    {
      id: 1,
      name: 'Fiction',
    },
    {
      id: 2,
      name: 'Romance',
    },
    {
      id: 3,
      name: 'Historical Fiction',
    },
    {
      id: 4,
      name: 'Classic Literature',
    },
    {
      id: 5,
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

  create(genre: Omit<Genre, 'id'>) {
    const newGenre = {
      id: this.genres.length + 1,
      ...genre,
    };

    this.genres.push(newGenre);

    return newGenre;
  }

  update(id: number, genreUpdate: Partial<Pick<Genre, 'name'>>) {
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

    return {
      message: 'Genre deleted successfully',
    };
  }
}

