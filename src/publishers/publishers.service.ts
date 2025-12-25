import { Injectable, NotFoundException } from '@nestjs/common';

export interface Publisher {
  id: number;
  name: string;
  email: string;
}

@Injectable()
export class PublishersService {
  private publishers: Publisher[] = [
    {
      id: 1,
      name: 'Penguin Classics',
      email: 'contact@penguinclassics.com',
    },
    {
      id: 2,
      name: 'HarperCollins',
      email: 'info@harpercollins.com',
    },
    {
      id: 3,
      name: 'Simon & Schuster',
      email: 'contact@simonandschuster.com',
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

  create(publisher: Omit<Publisher, 'id'>) {
    const newPublisher = {
      id: this.publishers.length + 1,
      ...publisher,
    };

    this.publishers.push(newPublisher);

    return newPublisher;
  }

  update(id: number, publisherUpdate: Partial<Pick<Publisher, 'name' | 'email'>>) {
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

    return {
      message: 'Publisher deleted successfully',
    };
  }
}

