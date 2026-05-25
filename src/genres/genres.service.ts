import { Injectable, NotFoundException } from '@nestjs/common';
import { Genre } from './entities/genre.entity';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';

@Injectable()
export class GenresService {
  private genres: Genre[] = [
    { id: 1, name: 'Fiction' },
    { id: 2, name: 'Biography' },
    { id: 3, name: 'History' },
    { id: 4, name: 'Science Fiction' },
  ];

  findAll(): Genre[] {
    return this.genres;
  }

  findOne(id: number): Genre {
    const genre = this.genres.find((g) => g.id === id);
    if (!genre) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }
    return genre;
  }

  create(createGenreDto: CreateGenreDto): Genre {
    const nextId =
      this.genres.length > 0
        ? Math.max(...this.genres.map((g) => g.id)) + 1
        : 1;

    const newGenre: Genre = {
      id: nextId,
      ...createGenreDto,
    };

    this.genres.push(newGenre);
    return newGenre;
  }

  update(id: number, updateGenreDto: UpdateGenreDto): Genre {
    const genre = this.findOne(id);
    Object.assign(genre, updateGenreDto);
    return genre;
  }

  delete(id: number): void {
    const index = this.genres.findIndex((g) => g.id === id);
    if (index === -1) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }
    this.genres.splice(index, 1);
  }
}
