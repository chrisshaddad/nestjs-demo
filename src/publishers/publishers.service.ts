import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class PublishersService {
  private publishers = [
    { id: 1, name: 'Penguin Books' },
    { id: 2, name: 'HarperCollins' },
  ];

  findAll() {
    return this.publishers;
  }

  findOne(id: number) {
    const publisher = this.publishers.find((p) => p.id === id);
    if (!publisher) throw new NotFoundException(`Publisher with ID ${id} not found`);
    return publisher;
  }

  create(data: { name: string }) {
    const newPublisher = {
      id: this.publishers.length ? this.publishers[this.publishers.length - 1].id + 1 : 1,
      ...data,
    };
    this.publishers.push(newPublisher);
    return newPublisher;
  }

  update(id: number, data: { name?: string }) {
    const index = this.publishers.findIndex((p) => p.id === id);
    if (index === -1) throw new NotFoundException(`Publisher with ID ${id} not found`);
    this.publishers[index] = { ...this.publishers[index], ...data };
    return this.publishers[index];
  }

  delete(id: number) {
    const index = this.publishers.findIndex((p) => p.id === id);
    if (index === -1) throw new NotFoundException(`Publisher with ID ${id} not found`);
    this.publishers.splice(index, 1);
  }
}