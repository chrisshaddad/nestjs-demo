import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Inject,
  forwardRef,
} from '@nestjs/common';
import { BooksService } from 'src/books/books.service';

@Injectable()
export class GenresService {
  private genres: {
    id: number;
    name: string;
  }[] = [
    {
      id: 1,
      name: 'Technology',
    },
    {
      id: 2,
      name: 'Fiction',
    },
  ];

  constructor(
    @Inject(forwardRef(() => BooksService))
    private readonly booksService: BooksService,
  ) {}

  private nextId = 3;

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
    if (!genre.name) {
      throw new BadRequestException('Genre name is required');
    }

    const newGenre = {
      id: this.nextId++,
      name: genre.name,
    };

    this.genres.push(newGenre);
    return newGenre;
  }

  update(id: number, genre: { name?: string }) {
    const index = this.genres.findIndex((g) => g.id === id);

    if (index === -1) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }

    this.genres[index] = {
      ...this.genres[index],
      ...genre,
    };

    return this.genres[index];
  }

  delete(id: number) {
    if (this.booksService.hasGenre(id)) {
      throw new BadRequestException(
        `Cannot delete genre ${id} because it is used by one or more books`,
      );
    }

    const index = this.genres.findIndex((g) => g.id === id);

    if (index === -1) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }

    this.genres.splice(index, 1);
    return { message: 'Genre deleted successfully' };
  }
}
