import { Injectable, NotFoundException } from '@nestjs/common';
import { Genre } from './entities/genre.entity';

@Injectable()
export class GenresService {
  private genres: Genre[] = [
    {
      id: 1,
      name: 'Fiction',
      description: 'Narrative literature based on imagination',
    },
    {
      id: 2,
      name: 'Romance',
      description: 'Focuses on love and relationships',
    },
    {
      id: 3,
      name: 'Adventure',
      description: 'Exciting stories with quests and exploration',
    },
    {
      id: 4,
      name: 'Classic',
      description: 'Timeless literary works',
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

  findByIds(ids: number[]) {
    const notFound: number[] = [];
    ids.forEach((id) => {
      if (!this.genres.find((g) => g.id === id)) {
        notFound.push(id);
      }
    });

    if (notFound.length > 0) {
      throw new NotFoundException(
        `Genres with IDs ${notFound.join(', ')} not found`,
      );
    }

    return ids.map((id) => this.genres.find((g) => g.id === id)!);
  }

  create(genre: { name: string; description?: string }) {
    const newGenre = {
      id: this.genres[this.genres.length - 1].id + 1,
      ...genre,
    };
    this.genres.push(newGenre);
    return newGenre;
  }

  update(id: number, genre: { name?: string; description?: string }) {
    const genreIndex = this.genres.findIndex((g) => g.id === id);

    if (genreIndex === -1) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }

    this.genres[genreIndex] = {
      ...this.genres[genreIndex],
      ...genre,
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
}
