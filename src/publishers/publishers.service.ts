import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

@Injectable()
export class PublishersService {
  private publishers: {
    id: number;
    name?: string;
    email?: string;
  }[] = [
    {
      id: 1,
      name: 'Penguin Books',
      email: 'contact@penguin.com',
    },
    {
      id: 2,
      name: 'HarperCollins',
      email: 'info@harpercollins.com',
    },
  ];

  private nextId = 3;

  findAll() {
    return this.publishers;
  }

  findOne(id: number) {
    const publisher = this.publishers.find((p) => p.id === id);
    if (!publisher) {
      throw new NotFoundException(`Publisher with ID ${id} not found`);
    }
    return publisher;
  }

  create(publisher: { name?: string; email?: string }) {
    if (!publisher.name) {
      throw new BadRequestException('Publisher name is required');
    }

    const newPublisher = {
      id: this.nextId++,
      ...publisher,
    };

    this.publishers.push(newPublisher);
    return newPublisher;
  }

  update(id: number, publisher: { name?: string; email?: string }) {
    const index = this.publishers.findIndex((p) => p.id === id);

    if (index === -1) {
      throw new NotFoundException(`Publisher with ID ${id} not found`);
    }

    this.publishers[index] = {
      ...this.publishers[index],
      ...publisher,
    };

    return this.publishers[index];
  }

  delete(id: number) {
    const index = this.publishers.findIndex((p) => p.id === id);

    if (index === -1) {
      throw new NotFoundException(`Publisher with ID ${id} not found`);
    }

    this.publishers.splice(index, 1);
    return { message: 'Publisher deleted successfully' };
  }
}
