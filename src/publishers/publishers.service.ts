import { Injectable, NotFoundException } from '@nestjs/common';
import { Publisher } from './entities/publisher.entity';

@Injectable()
export class PublishersService {
  private publishers: Publisher[] = [
    {
      id: 1,
      name: 'Penguin Classics',
      country: 'United Kingdom',
    },
    {
      id: 2,
      name: 'HarperCollins',
      country: 'United States',
    },
    {
      id: 3,
      name: 'Random House',
      country: 'United States',
    },
  ];

  findAll() {
    return this.publishers;
  }

  findOne(id: number) {
    const publisher = this.publishers.find((publisher) => publisher.id === id);
    if (!publisher) {
      throw new NotFoundException(`Publisher with ID ${id} not found`);
    }
    return publisher;
  }

  create(publisher: { name: string; country?: string }) {
    const newPublisher = {
      id: this.publishers[this.publishers.length - 1].id + 1,
      ...publisher,
    };
    this.publishers.push(newPublisher);
    return newPublisher;
  }

  update(id: number, publisher: { name?: string; country?: string }) {
    const publisherIndex = this.publishers.findIndex(
      (existingPublisher) => existingPublisher.id === id,
    );

    if (publisherIndex === -1) {
      throw new NotFoundException(`Publisher with ID ${id} not found`);
    }

    this.publishers[publisherIndex] = {
      ...this.publishers[publisherIndex],
      ...publisher,
    };
    return this.publishers[publisherIndex];
  }

  delete(id: number) {
    const publisherIndex = this.publishers.findIndex(
      (publisher) => publisher.id === id,
    );

    if (publisherIndex === -1) {
      throw new NotFoundException(`Publisher with ID ${id} not found`);
    }

    this.publishers.splice(publisherIndex, 1);
    return publisherIndex;
  }
}
