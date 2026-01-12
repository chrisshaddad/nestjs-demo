import { Injectable, NotFoundException } from '@nestjs/common';

type Genre = {
    id: number;
    name: string;
};

@Injectable()
export class GenresService {
    private genres: Genre[] = [
        { id: 1, name: 'Dystopian' },
        { id: 2, name: 'Classic' },
        { id: 3, name: 'Sci-Fi' },
    ];

    findAll(): Genre[] {
        return this.genres;
    }

    findOne(id: number): Genre {
        const genre = this.genres.find((g) => g.id === id);
        if (!genre) throw new NotFoundException('Genre not found');
        return genre;
    }

    create(name: string): Genre {
        const nextId =
            this.genres.length === 0
                ? 1
                : Math.max(...this.genres.map((g) => g.id)) + 1;

        const created: Genre = { id: nextId, name };
        this.genres.push(created);
        return created;
    }

    update(id: number, name: string): Genre {
        const genre = this.findOne(id);
        genre.name = name;
        return genre;
    }

    delete(id: number): { deletedId: number } {
        const index = this.genres.findIndex((g) => g.id === id);
        if (index === -1) throw new NotFoundException('Genre not found');
        this.genres.splice(index, 1);
        return { deletedId: id };
    }
}
