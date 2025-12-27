import { Injectable } from '@nestjs/common';

@Injectable()
export class GenresService {
    private genres = [
        { id: 1, name: 'Fiction' },
        { id: 2, name: 'Non-Fiction' },
        { id: 3, name: 'Science Fiction' },
        { id: 4, name: 'Mystery' },
        { id: 5, name: 'Romance' }
    ];

    findAll() {
        return this.genres;
    }

    findOne(id: number) {
        return this.genres.find((genre) => genre.id === id);
    }

    findByIds(ids: number[]) {
        return this.genres.filter((genre) => ids.includes(genre.id));
    }
}
