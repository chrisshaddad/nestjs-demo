import { Injectable , NotFoundException } from '@nestjs/common';

@Injectable()
export class PublishersService {
  private publishers = [
    {id: 1,
  title: 'Pride and Prejudice',
  authorId: 1,
  publisherId: 1,
    },
    {
    id: 2,
    title: 'Oliver Twist',
    authorId: 2,
    publisherId: 2,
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
}