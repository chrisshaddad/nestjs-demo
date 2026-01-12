import { Injectable, NotFoundException } from '@nestjs/common';

type Publisher = {
    id: number;
    name: string;
};

@Injectable()
export class PublishersService {
    private publishers: Publisher[] = [
        { id: 1, name: 'Penguin Random House' },
        { id: 2, name: 'HarperCollins' },
        { id: 3, name: 'Simon & Schuster' },
    ];


    findAll(): Publisher[] {
        return this.publishers;
    }

    findOne(id: number): Publisher {
        const publisher = this.publishers.find((p) => p.id === id);
        if (!publisher) throw new NotFoundException('Publisher not found');
        return publisher;
    }

    create(name: string): Publisher {
        const nextId =
            this.publishers.length === 0
                ? 1
                : Math.max(...this.publishers.map((p) => p.id)) + 1;

        const publisher: Publisher = { id: nextId, name };
        this.publishers.push(publisher);
        return publisher;
    }

    update(id: number, name: string): Publisher {
        const publisher = this.findOne(id);
        publisher.name = name;
        return publisher;
    }

    delete(id: number): { deletedId: number } {
        const index = this.publishers.findIndex((p) => p.id === id);
        if (index === -1) throw new NotFoundException('Publisher not found');
        this.publishers.splice(index, 1);
        return { deletedId: id };
    }
}
