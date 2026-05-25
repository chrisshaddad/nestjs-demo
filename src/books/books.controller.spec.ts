import { Test, TestingModule } from '@nestjs/testing';
import { AuthorsService } from '../authors/authors.service';
import { GenresService } from '../genres/genres.service';
import { PublishersService } from '../publishers/publishers.service';
import { BooksController } from './books.controller';
import { BooksService } from './books.service';

describe('BooksController', () => {
  let controller: BooksController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BooksController],
      providers: [
        BooksService,
        AuthorsService,
        PublishersService,
        GenresService,
      ],
    }).compile();

    controller = module.get<BooksController>(BooksController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('returns books with authors when includeAuthor is true', () => {
    expect(controller.findAll('true')[0]).toMatchObject({
      title: 'Pride and Prejudice',
      author: {
        name: 'Jane Austen',
      },
    });
  });
});
