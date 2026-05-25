import { Injectable, NotFoundException } from '@nestjs/common';

type Genre = {
  id: number;
  name: string;
  description?: string;
};

type CreateGenreInput = Omit<Genre, 'id'>;
type UpdateGenreInput = Partial<CreateGenreInput>;

@Injectable()
export class GenresService {
  private genres: Genre[] = [
    { id: 1, name: 'Fiction', description: 'Narrative literary works.' },
    { id: 2, name: 'Classic', description: 'Canonical and enduring works.' },
    { id: 3, name: 'Historical', description: 'Set in historical periods.' },
    {
      id: 4,
      name: 'Adventure',
      description: 'Stories centered around exploration and action.',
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

  create(genre: CreateGenreInput) {
    const newGenre = {
      id: this.genres.length ? this.genres[this.genres.length - 1].id + 1 : 1,
      ...genre,
    };

    this.genres.push(newGenre);
    return newGenre;
  }

  update(id: number, genreUpdate: UpdateGenreInput) {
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
