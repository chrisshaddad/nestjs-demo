import { Test, TestingModule } from '@nestjs/testing';
import { AuthorsService } from '../authors/authors.service';
import { GenresService } from '../genres/genres.service';
import { PublishersService } from '../publishers/publishers.service';
import { BooksService } from './books.service';

describe('BooksService', () => {
  let service: BooksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BooksService,
        AuthorsService,
        PublishersService,
        GenresService,
      ],
    }).compile();

    service = module.get<BooksService>(BooksService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns books with author details when requested', () => {
    const books = service.findAll(true);

    expect(books[0]).toMatchObject({
      id: 1,
      title: 'Pride and Prejudice',
      author: {
        id: 1,
        name: 'Jane Austen',
      },
    });
  });

  it('creates, updates, and deletes a book', () => {
    const created = service.create({
      title: 'Great Expectations',
      authorId: 2,
      publisherId: 2,
      genreIds: [1],
    });

    expect(created).toMatchObject({
      id: 3,
      title: 'Great Expectations',
      authorId: 2,
    });

    const updated = service.update(created.id, { title: 'Updated Title' });
    expect(updated.title).toBe('Updated Title');
    expect(service.delete(created.id)).toBe(2);
  });

  it('rejects books with unknown relationships', () => {
    expect(() =>
      service.create({
        title: 'Unknown Book',
        authorId: 999,
        publisherId: 1,
        genreIds: [1],
      }),
    ).toThrow('Author with ID 999 not found');
  });
});
