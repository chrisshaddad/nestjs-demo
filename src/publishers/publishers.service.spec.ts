import { Test, TestingModule } from '@nestjs/testing';
import { PublishersService } from './publishers.service';

describe('PublishersService', () => {
  let service: PublishersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PublishersService],
    }).compile();

    service = module.get<PublishersService>(PublishersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('creates, updates, and deletes a publisher', () => {
    const publisher = service.create({ name: 'New Publisher' });
    expect(publisher).toMatchObject({ id: 3, name: 'New Publisher' });

    expect(service.update(publisher.id, { name: 'Updated Publisher' })).toEqual(
      {
        id: publisher.id,
        name: 'Updated Publisher',
      },
    );
    expect(service.delete(publisher.id)).toBe(2);
  });
});
