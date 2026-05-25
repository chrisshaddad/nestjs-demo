import { Test, TestingModule } from '@nestjs/testing';
import { AuthorsService } from './authors.service';

describe('AuthorsService', () => {
  let service: AuthorsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuthorsService],
    }).compile();

    service = module.get<AuthorsService>(AuthorsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('creates and finds an author', () => {
    const author = service.create({
      name: 'New Author',
      email: 'new.author@example.com',
    });

    expect(service.findOne(author.id)).toEqual(author);
  });
});
