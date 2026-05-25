import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class PublishersService {
    private publishers = [
        {id: 1, name: 'Penguin Random House'},
        {id: 2, name: 'Delacorte Press'},
        {id: 3, name: 'Simon & Schuster'},
    ];

    //get all publishers
    findAll() {
        return this.publishers;
    }

    //get a publisher by id
    findOne(id: number) {
        const publisher = this.publishers.find(publisher => publisher.id === id);

        if (!publisher) {
            throw new NotFoundException(`Publisher with ID ${id} not found`);
        }

        return publisher;
    }

    //create a new publisher
    create(name: string) {
        const newPublisher = {
            id: this.publishers.length + 1,
            name,
        };
        this.publishers.push(newPublisher);
        return newPublisher;
    }

    //update a publisher
    update(id: number, name: string) {
        const publisher = this.publishers.find(publisher => publisher.id === id);

        if(!publisher) {
            throw new NotFoundException(`Publisher with ID ${id} not found`);
        }

        publisher.name = name;
        return publisher;
    }

    //delete a publisher
    delete(id: number) {
        const index = this.publishers.findIndex(publisher => publisher.id === id);
        if (index === -1) {
            throw new NotFoundException(`Publisher with ID ${id} not found`);
        }
        const publisher = this.publishers[index];
        this.publishers.splice(index, 1);
        return publisher;
    }
}
