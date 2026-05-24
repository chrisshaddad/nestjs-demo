import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePublisherDto } from './dto/create-publisher.dto';
import { UpdatePublisherDto } from './dto/update-publisher.dto';

export type Publisher = {
  id: number;
  name: string;
};

@Injectable()
export class PublishersService {
  private publishers: Publisher[] = [
    {
      id: 1,
      name: 'Penguin Classics',
    },
    {
      id: 2,
      name: 'Vintage Books',
    },
    {
      id: 3,
      name: 'Oxford University Press',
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

  create(publisher: CreatePublisherDto) {
    const newPublisher = {
      id: this.getNextId(),
      ...publisher,
    };

    this.publishers.push(newPublisher);
    return newPublisher;
  }

  update(id: number, publisherUpdate: UpdatePublisherDto) {
    const publisherIndex = this.publishers.findIndex(
      (publisher) => publisher.id === id,
    );

    if (publisherIndex === -1) {
      throw new NotFoundException(`Publisher with ID ${id} not found`);
    }

    this.publishers[publisherIndex] = {
      ...this.publishers[publisherIndex],
      ...publisherUpdate,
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

  private getNextId() {
    return this.publishers.length === 0
      ? 1
      : Math.max(...this.publishers.map((publisher) => publisher.id)) + 1;
  }
}
