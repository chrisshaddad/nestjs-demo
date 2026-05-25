import { Injectable, NotFoundException } from '@nestjs/common';
import { Publisher } from './entities/publisher.entity';
import { CreatePublisherDto } from './dto/create-publisher.dto';
import { UpdatePublisherDto } from './dto/update-publisher.dto';

@Injectable()
export class PublishersService {
  private publishers: Publisher[] = [
    { id: 1, name: 'Penguin Books', country: 'United Kingdom' },
    { id: 2, name: 'HarperCollins', country: 'United States' },
    { id: 3, name: 'Macmillan Publishers', country: 'United Kingdom' },
  ];

  findAll(): Publisher[] {
    return this.publishers;
  }

  findOne(id: number): Publisher {
    const publisher = this.publishers.find((p) => p.id === id);
    if (!publisher) {
      throw new NotFoundException(`Publisher with ID ${id} not found`);
    }
    return publisher;
  }

  create(createPublisherDto: CreatePublisherDto): Publisher {
    const nextId =
      this.publishers.length > 0
        ? Math.max(...this.publishers.map((p) => p.id)) + 1
        : 1;

    const newPublisher: Publisher = {
      id: nextId,
      ...createPublisherDto,
    };

    this.publishers.push(newPublisher);
    return newPublisher;
  }

  update(id: number, updatePublisherDto: UpdatePublisherDto): Publisher {
    const publisher = this.findOne(id);
    Object.assign(publisher, updatePublisherDto);
    return publisher;
  }

  delete(id: number): void {
    const index = this.publishers.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`Publisher with ID ${id} not found`);
    }
    this.publishers.splice(index, 1);
  }
}
