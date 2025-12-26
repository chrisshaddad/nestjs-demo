import { Injectable, NotFoundException } from '@nestjs/common';
import type { Except } from 'type-fest';

type IPublisher = {
  id: number;
  name: string;
};

@Injectable()
export class PublishersService {
  private publishers: IPublisher[] = [
    {
      id: 1,
      name: 'Penguin Random House',
    },
    {
      id: 2,
      name: 'HarperCollins',
    },
    {
      id: 3,
      name: 'Simon & Schuster',
    },
  ];

  findAll() {
    return this.publishers;
  }

  findOne(id: number) {
    return this.publishers.find((publisher) => publisher.id === id);
  }

  create(publisher: Except<IPublisher, 'id'>) {
    const newPublisher: IPublisher = {
      id: this.publishers[this.publishers.length - 1].id + 1,
      ...publisher,
    };
    this.publishers.push(newPublisher);
    return newPublisher;
  }

  update(id: number, publisher: Partial<Except<IPublisher, 'id'>>) {
    const publisherIndex = this.publishers.findIndex(
      (publisher) => publisher.id === id,
    );

    if (publisherIndex === -1) {
      return null;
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
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    const deletedPublisher = this.publishers[publisherIndex];
    this.publishers.splice(publisherIndex, 1);
    return deletedPublisher;
  }
}
