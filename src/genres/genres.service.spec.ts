import { Test, TestingModule } from '@nestjs/testing';
import { GenresService } from './genres.service';

describe('GenresService', () => {
  let service: GenresService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GenresService],
    }).compile();

    service = module.get<GenresService>(GenresService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('creates, updates, and deletes a genre', () => {
    const genre = service.create({ name: 'Drama' });
    expect(genre).toMatchObject({ id: 4, name: 'Drama' });

    expect(service.update(genre.id, { name: 'Modern Drama' })).toEqual({
      id: genre.id,
      name: 'Modern Drama',
    });
    expect(service.delete(genre.id)).toBe(3);
  });
});
