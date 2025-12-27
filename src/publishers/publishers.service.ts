import { Injectable } from '@nestjs/common';

@Injectable()
export class PublishersService {
    private publishers = [
        {
            id: 1,
            name: 'Penguin Random House',
            country: 'United States',
        },
        {
            id: 2,
            name: 'HarperCollins',
            country: 'United States'
        },
        {
            id: 3,
            name: 'Macmillan Publishers',
            country: 'United Kingdom'
        },
        {
            id: 4,
            name: 'Simon & Schuster',
            country: 'United States'
        }
    ];

    findAll() {
        return this.publishers;
    }

    findOne(id: number) {
        return this.publishers.find((publisher) => publisher.id === id);
    } 

    findByCountry(country: string) {
        return this.publishers.filter((publisher) => publisher.country === country);
    }

    create(publisher: { name: string; country: string }) {
        const newPublisher = {
            id: this.publishers[this.publishers.length - 1].id + 1,
            ...publisher,
        };
        this.publishers.push(newPublisher);
        return newPublisher;
    }
    
    update(id: number, publisherUpdate: { name?: string; country?: string }) {
        const publisher = this.findOne(id);
        if (publisher) {
            Object.assign(publisher, publisherUpdate);
            return publisher;
        }
        return null;
    }

    delete(id: number) {
        const index = this.publishers.findIndex((publisher) => publisher.id === id);
        if (index !== -1) {
            const deleted = this.publishers.splice(index, 1);
            return deleted[0];
        }
        return null;
    }
}
