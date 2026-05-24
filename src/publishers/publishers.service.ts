import { Injectable, NotFoundException } from '@nestjs/common';
import { BooksService } from 'src/books/books.service';

@Injectable()
export class PublishersService {
  private publishers = [
    {
      id: 1,
      name: 'Publisher Name',
    },
    {
      id: 2,
      name: 'Publisher Name 2',
    },
    {
      id: 3,
      name: 'Publisher Name 3',
    },
  ];

  constructor(private readonly booksService: BooksService) {}

  findAll() {
    return this.publishers;
  }

  findOne(id:number) {
    const publisher = this.publishers.find((publisher) => publisher.id === id);
    if (!publisher) {
      throw new NotFoundException(`Publisher with ID ${id} not found.`);
    }
    return publisher;
  }

  getBooks(publisherId: number) {
    return this.booksService.findAll().filter((book) => book.publisherId === publisherId);
  }

  create(publisher: { name: string }) {
    const newPublisher = {
      id: this.publishers[ this.publishers.length - 1].id + 1,
      ...publisher,
    };
    this.publishers.push(newPublisher);
    return newPublisher;
  }

  update(id: number, publisher: {name?: string}) {
    const publisherIndex = this.publishers.findIndex((publisher) => publisher.id === id);
    if (publisherIndex === -1) {
      throw new NotFoundException(`Publisher with ID ${id} not found.`);
    }
    this.publishers[publisherIndex] = {
      ...this.publishers[publisherIndex],
      ...publisher,
    };
    return this.publishers[publisherIndex];
  }

  delete(id: number) {
    const publisherIndex = this.publishers.findIndex((publisher) => publisher.id === id);
    if (publisherIndex === -1) {
      throw new NotFoundException(`Publisher with ID ${id} not found.`);
    }
    this.getBooks(id).forEach((book) => {
      this.booksService.update(book.id, { publisherId: undefined });
    });
    this.publishers.splice(publisherIndex, 1);
    return publisherIndex;
  }
}