import { 
    Injectable, 
    NotFoundException, 
    BadRequestException, 
    Inject, 
    forwardRef 
} from '@nestjs/common';
import { BooksService } from 'src/books/books.service';

@Injectable()
export class GenresService {
    private genres = [
        { id: 1, name: 'Action' },
        { id: 2, name: 'Comedy' },
        { id: 3, name: 'Drama' }
    ];

    constructor(
        @Inject(forwardRef(() => BooksService))
        private readonly booksService: BooksService,
    ) {}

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
        const newGenre = {
            id: this.genres[this.genres.length - 1].id + 1,
            ...genre,
        };
        this.genres.push(newGenre);
        return newGenre;
    }

    update(id: number, genre: { name?: string }) {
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
        const genreIndex = this.genres.findIndex((g) => g.id === id);
        if (genreIndex === -1) {
            throw new NotFoundException(`Genre with ID ${id} not found`);
        }

        if (this.booksService.hasGenre(id)) {
            throw new BadRequestException('Cannot delete genre because it is used by one or more books');
        }

        this.genres.splice(genreIndex, 1);
        return genreIndex;
    }
}
