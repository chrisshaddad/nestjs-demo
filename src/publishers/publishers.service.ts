import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class PublishersService {
  private publishers = [
    { id: 1, name: 'Penguin Books' },
    { id: 2, name: 'HarperCollins' },
    { id: 3, name: 'Oxford Press' },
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

  create(publisher: { name: string }) {
    const newPublisher = {
      id: this.publishers.length
        ? this.publishers[this.publishers.length - 1].id + 1
        : 1,
      ...publisher,
    };

    this.publishers.push(newPublisher);
    return newPublisher;
  }

  update(id: number, publisherUpdate: { name?: string }) {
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

    const deletedPublisher = this.publishers[publisherIndex];
    this.publishers.splice(publisherIndex, 1);

    return deletedPublisher;
  }
}